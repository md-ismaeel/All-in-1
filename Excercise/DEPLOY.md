# Deploying PixelCart to AWS EC2 (Docker + Nginx + S3 + GitHub Actions)

```
GitHub push to main
   → Actions: typecheck · build · npm audit → build Docker image → push to GHCR
   → SSH to EC2 → docker compose pull/up → wait for /health → rollback if unhealthy

Internet → Nginx :80/:443 → API container :5000 → Redis (container) / MongoDB Atlas
                                              └→ S3 (images, via the EC2 IAM role)
```

## 1. S3 bucket for product images

1. S3 → **Create bucket** (e.g. `pixelcart-media-prod`, region `ap-south-1`).
2. Public access, pick ONE:
   - **Recommended:** keep "Block all public access" ON and put **CloudFront** in front (Origin Access Control). Set `AWS_CLOUDFRONT_URL=https://dxxxx.cloudfront.net`.
   - **Simple:** turn OFF "Block public access" and add this bucket policy so images are readable by URL:
     ```json
     {
       "Version": "2012-10-17",
       "Statement": [
         {
           "Effect": "Allow",
           "Principal": "*",
           "Action": "s3:GetObject",
           "Resource": "arn:aws:s3:::pixelcart-media-prod/pixelcart/*"
         }
       ]
     }
     ```
3. **IAM role for the server** (no access keys stored anywhere): IAM → Roles → Create role → EC2 → attach this inline policy:
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Effect": "Allow",
         "Action": ["s3:PutObject", "s3:DeleteObject"],
         "Resource": "arn:aws:s3:::pixelcart-media-prod/pixelcart/*"
       }
     ]
   }
   ```
   Name it `pixelcart-ec2-role`.

## 2. Launch the EC2 instance

- Ubuntu 24.04 LTS, `t3.small` or larger (the API + Redis + Nginx need ~1 GB), 20 GB disk.
- **IAM instance profile:** `pixelcart-ec2-role`.
- **Security group inbound:** 22 (SSH) from _your IP only_, 80 and 443 from anywhere.
- Create a key pair, keep the `.pem` file safe. Allocate an **Elastic IP** so the address never changes.

## 3. Prepare the server (once)

```bash
scp -i key.pem deploy/ec2-setup.sh ubuntu@<ELASTIC_IP>:~
ssh -i key.pem ubuntu@<ELASTIC_IP> 'bash ec2-setup.sh'
```

Log out and back in, then create the environment file on the server:

```bash
mkdir -p ~/pixelcart && nano ~/pixelcart/.env     # paste .env.production.example and fill it in
openssl rand -hex 32                              # run twice: JWT_SECRET and JWT_REFRESH_SECRET
```

## 4. Connect GitHub Actions

Repo → Settings → Secrets and variables → Actions → add:

| Secret        | Value                                                                                                                                              |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `EC2_HOST`    | the Elastic IP (or domain)                                                                                                                         |
| `EC2_USER`    | `ubuntu`                                                                                                                                           |
| `EC2_SSH_KEY` | full contents of a **dedicated deploy key** (`ssh-keygen -t ed25519 -f deploy_key`; put `deploy_key.pub` in the server's `~/.ssh/authorized_keys`) |

Also make sure Settings → Actions → General → Workflow permissions allows the workflow to write packages.

## 5. Deploy

`git push origin main` → watch the **Actions** tab. First run builds the image, copies the compose/Nginx files, and starts everything.
Check: `curl http://<ELASTIC_IP>/health` → `"success": true`, MongoDB and Redis `up`.
Manual deploy or rollback on the server: `API_IMAGE=ghcr.io/<owner>/pixelcart-server:<sha> bash ~/pixelcart/deploy/deploy.sh`

## 6. HTTPS (after pointing a domain's A record at the Elastic IP)

```bash
sudo apt-get install -y certbot
sudo certbot certonly --webroot -w /var/lib/docker/volumes/pixelcart_certbot_www/_data -d api.example.com
cp ~/pixelcart/deploy/nginx/ssl.conf.example ~/pixelcart/deploy/nginx/default.conf   # edit the domain
cd ~/pixelcart && docker compose -f docker-compose.prod.yml restart nginx
sudo systemctl status certbot.timer     # auto-renewal; add a hook: --deploy-hook "docker compose -f ~/pixelcart/docker-compose.prod.yml restart nginx"
```

(The volume path depends on the compose project name; check with `docker volume ls`.)
Because the deploy job re-copies `deploy/`, commit your edited `default.conf` to the repo so it isn't overwritten.

## 7. Razorpay webhook

Dashboard → Webhooks → URL `https://api.example.com/api/v1/payments/webhook`, events `payment.captured`, `order.paid`, `payment.failed`; paste the secret into `RAZORPAY_WEBHOOK_SECRET`, then restart: `docker compose -f docker-compose.prod.yml up -d`.

## Useful commands on the server

```bash
cd ~/pixelcart
docker compose -f docker-compose.prod.yml ps
docker compose -f docker-compose.prod.yml logs -f api
docker compose -f docker-compose.prod.yml exec redis redis-cli info memory
```
