# Linux File System: Basic to Advanced Guide

A practical, hands-on guide to the Linux file system, from navigating directories to LVM, RAID, encryption, and troubleshooting.

> **Safety first:** Many commands here (`mkfs`, `fdisk`, `dd`, `rm -rf`) can destroy data. Practice in a virtual machine or with loop devices (see [Practice Lab](#practice-lab)), never on a disk you care about.

---

## Table of Contents

1. [Basics](#1-basics)
2. [Intermediate](#2-intermediate)
3. [Advanced](#3-advanced)
4. [Troubleshooting](#4-troubleshooting)
5. [Practice Lab](#practice-lab)
6. [Exercises](#exercises)
7. [Cheat Sheet](#cheat-sheet)
8. [Learning Path](#learning-path)

---

## 1. Basics

### 1.1 Everything is a file

Linux has a **single directory tree** that starts at `/` (root). There are no drive letters like `C:`. Regular files, directories, devices, sockets, and even running processes are exposed through the file system.

### 1.2 Directory hierarchy (FHS)

The Filesystem Hierarchy Standard (FHS) defines what goes where.

| Directory | Purpose |
|---|---|
| `/` | Root of the entire tree |
| `/home` | User home directories (`/home/alice`) |
| `/root` | Home directory of the root user |
| `/etc` | System-wide configuration files |
| `/var` | Variable data: logs (`/var/log`), caches, mail, spools |
| `/usr` | User programs, libraries, docs (`/usr/bin`, `/usr/lib`, `/usr/share`) |
| `/bin`, `/sbin`, `/lib` | Essential binaries and libraries (symlinks to `/usr/...` on modern distros) |
| `/tmp` | Temporary files (often cleared on reboot) |
| `/dev` | Device files (`/dev/sda`, `/dev/null`, `/dev/zero`) |
| `/proc` | Virtual FS: process and kernel information |
| `/sys` | Virtual FS: devices and kernel parameters |
| `/mnt`, `/media` | Mount points for temporary or removable filesystems |
| `/opt` | Optional third-party software |
| `/boot` | Kernel, initramfs, bootloader files |
| `/run` | Runtime data since boot (PID files, sockets) |
| `/srv` | Data served by the system (web, FTP) |

### 1.3 Paths

- **Absolute path:** starts with `/`, for example `/etc/hosts`
- **Relative path:** relative to the current directory, for example `../docs/file.txt`
- `.` is the current directory, `..` is the parent, `~` is your home directory
- Linux is **case-sensitive**: `File.txt` and `file.txt` are different files

### 1.4 Essential commands

```bash
pwd                      # print working directory
ls -lah                  # list: long format, hidden files, human-readable sizes
cd /var/log              # change directory
cd -                     # go back to the previous directory
mkdir -p a/b/c           # create nested directories
touch file.txt           # create empty file or update timestamp
cp -r src/ dest/         # copy recursively
mv old new               # move or rename
rm file.txt              # delete a file
rm -rf dir/              # delete a directory recursively (no trash, no undo!)
cat file                 # print a file
less file                # page through a file
head -n 20 file          # first 20 lines
tail -f /var/log/syslog  # follow a file as it grows
tree -L 2                # directory tree, 2 levels deep
```

### 1.5 Finding things

```bash
find / -name "*.conf" 2>/dev/null        # by name
find /var -type f -size +100M            # files larger than 100 MB
find . -mtime -1                         # modified in the last day
find . -type f -name "*.log" -delete     # find and delete
grep -rn "error" /var/log                # search inside files
locate nginx.conf                        # fast search (uses a database; run updatedb)
which python3                            # location of an executable
```

### 1.6 Disk usage

```bash
df -h                    # space used per filesystem
du -sh *                 # size of each item in the current directory
du -h --max-depth=1 /var | sort -h       # biggest directories first
```

---

## 2. Intermediate

### 2.1 File types

The first character of `ls -l` output shows the type:

| Char | Type |
|---|---|
| `-` | Regular file |
| `d` | Directory |
| `l` | Symbolic link |
| `b` | Block device (disks) |
| `c` | Character device (terminals) |
| `s` | Socket |
| `p` | Named pipe (FIFO) |

### 2.2 Permissions

Example: `-rwxr-xr-- 1 alice dev 4096 Oct 2 file.sh`

- Type: `-`
- Owner (user): `rwx`
- Group: `r-x`
- Others: `r--`

| Bit | Value | On a file | On a directory |
|---|---|---|---|
| `r` | 4 | Read contents | List entries |
| `w` | 2 | Modify contents | Create, delete, rename entries |
| `x` | 1 | Execute | Enter (`cd`) and access entries |

```bash
chmod 754 file           # numeric: owner=7, group=5, others=4
chmod u+x,g-w file       # symbolic
chmod -R 755 dir/        # recursive
chown alice:dev file     # change owner and group
chgrp dev file           # change group only
```

**Special permission bits**

| Bit | Numeric | Effect |
|---|---|---|
| setuid | `4xxx` | Executable runs as the file's owner (for example `/usr/bin/passwd`) |
| setgid | `2xxx` | Runs as the file's group. On a directory, new files inherit the directory's group |
| sticky | `1xxx` | Only a file's owner can delete it within the directory (for example `/tmp`) |

```bash
chmod u+s file           # setuid
chmod g+s dir            # setgid
chmod +t dir             # sticky
```

**umask** controls default permissions for new files:

```bash
umask            # show current mask, commonly 0022
umask 027        # new files: 640, new directories: 750
```

Files start from `666` and directories from `777`, then the umask bits are removed.

### 2.3 Links

```bash
ln file hardlink                 # hard link
ln -s /path/to/target symlink    # symbolic (soft) link
readlink -f symlink              # resolve the final target
```

| | Hard link | Symbolic link |
|---|---|---|
| Points to | Same inode | A path (text) |
| Cross filesystems | No | Yes |
| Link to directories | No | Yes |
| If original is deleted | Data survives | Link dangles (breaks) |
| Own inode | No (shared) | Yes |

### 2.4 Inodes

An **inode** stores a file's metadata: owner, permissions, size, timestamps, and pointers to data blocks. It does **not** store the file name. A directory is just a table mapping **names to inode numbers**.

```bash
ls -i file               # show inode number
stat file                # full metadata
df -i                    # inode usage per filesystem
```

> You can run out of **inodes** while still having free **space** (typically millions of tiny files).

### 2.5 Timestamps

| Name | Meaning |
|---|---|
| `atime` | Last access |
| `mtime` | Last content modification |
| `ctime` | Last metadata change (permissions, owner, rename) |

```bash
stat file
ls -l --time=atime file
touch -d "2026-01-01 10:00" file
```

### 2.6 Redirection and special files

```bash
command > out.txt        # overwrite stdout
command >> out.txt       # append
command 2> err.txt       # stderr to file
command > all.txt 2>&1   # both to the same file
command > /dev/null      # discard output
```

| Device | Behavior |
|---|---|
| `/dev/null` | Discards everything written, reads empty |
| `/dev/zero` | Endless stream of zero bytes |
| `/dev/random`, `/dev/urandom` | Random data |

### 2.7 Disks, partitions, and mounting

```bash
lsblk                    # tree of block devices
lsblk -f                 # include filesystem types and UUIDs
blkid                    # UUIDs and types
findmnt                  # all mounts as a tree
```

**Partition, format, mount:**

```bash
sudo fdisk /dev/sdb              # interactive partitioning (or parted / gdisk)
sudo mkfs.ext4 /dev/sdb1         # create a filesystem
sudo mkdir -p /mnt/data
sudo mount /dev/sdb1 /mnt/data   # mount
sudo umount /mnt/data            # unmount
```

**Persistent mounts** go in `/etc/fstab`:

```fstab
# device                 mount   type  options          dump fsck
UUID=1234-abcd-5678      /data   ext4  defaults,noatime  0    2
```

| Field | Meaning |
|---|---|
| 1 | Device (prefer `UUID=`, not `/dev/sdX`, which can change) |
| 2 | Mount point |
| 3 | Filesystem type |
| 4 | Mount options |
| 5 | `dump` backup flag (usually 0) |
| 6 | `fsck` order (0 = skip, 1 = root, 2 = others) |

Always test before rebooting:

```bash
sudo mount -a            # applies fstab; errors show up now, not at boot
```

### 2.8 Swap

```bash
swapon --show
free -h
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
# fstab: /swapfile none swap sw 0 0
```

### 2.9 Archiving and compression

```bash
tar -czf backup.tar.gz /path/dir     # create gzip archive
tar -xzf backup.tar.gz -C /dest      # extract
tar -tf backup.tar.gz                # list contents
rsync -avh --progress src/ dest/     # efficient copy/sync
```

---

## 3. Advanced

### 3.1 Filesystem types

| Filesystem | Notes |
|---|---|
| **ext4** | Default on many distros. Journaling, mature, reliable, general-purpose |
| **XFS** | Excellent for large files and parallel I/O (RHEL default). Can grow, **cannot shrink** |
| **Btrfs** | Copy-on-write, snapshots, subvolumes, checksums, compression, built-in RAID |
| **ZFS** | Pool-based, snapshots, checksums, send/receive (out-of-tree kernel module) |
| **F2FS** | Designed for flash storage |
| **tmpfs** | RAM-backed (`/dev/shm`, `/run`) |
| **NFS / CIFS / SSHFS** | Network filesystems |
| **overlayfs** | Layered filesystem used by Docker and containers |
| **FAT32 / exFAT / NTFS** | Compatibility with Windows and removable media |

### 3.2 Journaling

Before changing metadata, the filesystem writes the intended change to a **journal**. After a crash, it replays the journal instead of doing a full `fsck`.

ext4 journal modes:

| Mode | Behavior |
|---|---|
| `data=ordered` (default) | Metadata journaled; data written before metadata commit |
| `data=writeback` | Metadata journaled only; fastest, least safe |
| `data=journal` | Data and metadata journaled; safest, slowest |

### 3.3 ext4 internals

The disk is divided into **block groups**. Each group contains:

- A copy of the **superblock** (global filesystem info)
- **Group descriptors**
- **Block bitmap** and **inode bitmap** (which are free/used)
- **Inode table**
- **Data blocks**

Files use **extents** (a start block plus a length) instead of long per-block pointer chains, which is faster and uses less metadata.

```bash
sudo dumpe2fs -h /dev/sda1       # superblock summary
sudo tune2fs -l /dev/sda1        # tunable parameters
sudo tune2fs -L mylabel /dev/sdb1   # set a label
sudo debugfs /dev/sda1           # low-level interactive inspection
sudo e2fsck -f /dev/sdb1         # force a check (unmounted)
sudo resize2fs /dev/sdb1         # grow/shrink ext4
```

### 3.4 VFS (Virtual File System)

The **VFS** is the kernel layer that gives all filesystems one common interface (`open`, `read`, `write`, `stat`, ...). That is why `cp` and `cat` behave the same on ext4, NFS, and tmpfs.

Core VFS objects:

| Object | Role |
|---|---|
| **superblock** | Represents a mounted filesystem |
| **inode** | Represents a file's metadata |
| **dentry** | Cached path component (name to inode), speeds up lookups |
| **file** | Represents an open file (offset, mode) for a process |

The **page cache** keeps recently used file data in RAM:

```bash
free -h                                   # "buff/cache" column
sync                                      # flush dirty pages to disk
echo 3 | sudo tee /proc/sys/vm/drop_caches   # testing only: drop caches
```

### 3.5 LVM (Logical Volume Manager)

LVM adds a flexible layer between disks and filesystems:

```
Physical disks → PV (physical volume) → VG (volume group) → LV (logical volume) → filesystem
```

```bash
sudo pvcreate /dev/sdb /dev/sdc               # initialize disks
sudo vgcreate vg_data /dev/sdb /dev/sdc       # pool them
sudo lvcreate -L 50G -n lv_app vg_data        # carve out a volume
sudo mkfs.ext4 /dev/vg_data/lv_app
sudo mount /dev/vg_data/lv_app /app

# Grow online (LV and filesystem together)
sudo lvextend -r -L +10G /dev/vg_data/lv_app

# Snapshot
sudo lvcreate -s -L 5G -n snap /dev/vg_data/lv_app

# Inspect
sudo pvs; sudo vgs; sudo lvs
```

Benefits: resize volumes online, span multiple disks, snapshots, easy migration (`pvmove`).

### 3.6 Software RAID (mdadm)

```bash
sudo mdadm --create /dev/md0 --level=1 --raid-devices=2 /dev/sdb /dev/sdc
cat /proc/mdstat
sudo mdadm --detail /dev/md0
sudo mdadm --detail --scan | sudo tee -a /etc/mdadm/mdadm.conf
```

| Level | Description | Min disks | Fault tolerance |
|---|---|---|---|
| 0 | Striping (speed, no redundancy) | 2 | None |
| 1 | Mirroring | 2 | N-1 disks |
| 5 | Striping + single parity | 3 | 1 disk |
| 6 | Striping + double parity | 4 | 2 disks |
| 10 | Stripe of mirrors | 4 | 1 per mirror pair |

> RAID is **not** a backup. It protects against disk failure, not deletion, corruption, or ransomware.

### 3.7 ACLs, extended attributes, and file flags

**POSIX ACLs** give fine-grained permissions beyond owner/group/others:

```bash
getfacl file
setfacl -m u:bob:rw file          # give user bob read/write
setfacl -m g:devs:rx dir          # give group devs read/execute
setfacl -d -m u:bob:rwx dir       # default ACL for new files in dir
setfacl -x u:bob file             # remove one entry
setfacl -b file                   # remove all ACLs
```

**File attributes (flags):**

```bash
lsattr file
sudo chattr +i file               # immutable: cannot be modified, deleted, or renamed (even by root)
sudo chattr +a logfile            # append-only
sudo chattr -i file               # remove flag
```

**Extended attributes (xattrs):**

```bash
setfattr -n user.comment -v "reviewed" file
getfattr -d file
```

**SELinux / AppArmor** add mandatory access control on top of normal permissions:

```bash
ls -Z file                        # show SELinux context
sudo restorecon -Rv /var/www      # restore default contexts
getenforce                        # Enforcing / Permissive / Disabled
```

### 3.8 Disk quotas

Limit usage per user or group:

```bash
# 1. Add options in /etc/fstab: defaults,usrquota,grpquota
sudo mount -o remount /data
sudo quotacheck -cug /data        # create quota files
sudo quotaon /data
sudo edquota -u alice             # set limits
sudo repquota -a                  # report
```

### 3.9 Btrfs

```bash
sudo mkfs.btrfs /dev/sdb
sudo mount /dev/sdb /data
sudo btrfs subvolume create /data/@projects
sudo btrfs subvolume snapshot /data/@projects /data/snap1
sudo btrfs subvolume list /data
sudo btrfs scrub start /data      # verify checksums
sudo btrfs filesystem df /data
```

Mount with compression: `mount -o compress=zstd /dev/sdb /data`

### 3.10 Encryption (LUKS / dm-crypt)

```bash
sudo cryptsetup luksFormat /dev/sdb1     # WARNING: destroys existing data
sudo cryptsetup open /dev/sdb1 secure    # creates /dev/mapper/secure
sudo mkfs.ext4 /dev/mapper/secure
sudo mount /dev/mapper/secure /mnt/secure

# When done
sudo umount /mnt/secure
sudo cryptsetup close secure
```

For automatic unlocking at boot, use `/etc/crypttab` plus `/etc/fstab`.

### 3.11 Virtual filesystems (introspection)

```bash
cat /proc/cpuinfo
cat /proc/meminfo
cat /proc/mounts
ls -l /proc/<PID>/fd              # files a process has open
cat /proc/<PID>/cmdline | tr '\0' ' '
cat /sys/block/sda/queue/scheduler
cat /sys/block/sda/queue/rotational   # 0 = SSD, 1 = HDD
```

### 3.12 Mount options and namespaces

```bash
mount -o remount,ro /data                 # remount read-only
mount -o noexec,nosuid,nodev /dev/sdb1 /mnt/usb   # hardened mount
mount --bind /src /dest                   # bind mount: same directory in two places
mount -t tmpfs -o size=512m tmpfs /mnt/ram
```

Useful security options: `noexec` (no executables), `nosuid` (ignore setuid), `nodev` (ignore device files).

### 3.13 Performance tuning

- **Mount options:** `noatime` or `relatime` reduces write overhead from access-time updates
- **SSD TRIM:** run `sudo fstrim -av` periodically (or enable `fstrim.timer`) instead of mounting with `discard`
- **I/O scheduler:** `none` or `mq-deadline` suits NVMe/SSD; `bfq` suits desktops and HDDs
- **Alignment:** align partitions to 1 MiB (default in modern `fdisk`/`parted`)
- **Choose the right filesystem:** XFS for big files and parallel workloads, ext4 for general use, Btrfs/ZFS for snapshots and integrity

```bash
iostat -x 1                       # per-device I/O stats
iotop                             # per-process I/O
```

---

## 4. Troubleshooting

### Toolbox

```bash
lsof +D /mnt/data                 # processes using a mount
fuser -vm /mnt/data               # same idea, shorter output
iostat -x 1; iotop                # I/O performance
strace -e trace=file cmd          # which files a program touches
dmesg | grep -i -E "error|ext4|xfs"   # kernel filesystem/disk errors
journalctl -k -p err              # kernel errors via systemd
smartctl -a /dev/sda              # disk health (smartmontools)
find / -xdev -size +1G            # large files on one filesystem
```

### Common problems

| Symptom | Cause and fix |
|---|---|
| **"No space left on device"** but `df -h` shows free space | Out of inodes: check `df -i`. Or deleted-but-open files: `lsof \| grep deleted`, then restart the holding process |
| **Filesystem became read-only** | Usually an error-triggered remount. Check `dmesg`, back up data, unmount, run `fsck` |
| **`umount: target is busy`** | A process or your shell is inside it. Use `lsof`/`fuser`, `cd /`, or `umount -l` (lazy) as a last resort |
| **Boot drops to emergency mode** | Bad `/etc/fstab` entry. Fix the line, use `nofail` for non-critical mounts |
| **"Permission denied"** | Check `ls -l`, parent directory `x` bit, ACLs (`getfacl`), immutable flag (`lsattr`), SELinux (`ls -Z`) |
| **Disk full from logs** | `du -h --max-depth=1 /var/log`; rotate with `logrotate`, `journalctl --vacuum-size=200M` |
| **Slow I/O** | `iostat -x`, check scheduler, failing disk (`smartctl`), mount options |

### Repairing a filesystem

```bash
sudo umount /dev/sdb1             # must be unmounted
sudo fsck -f /dev/sdb1            # ext4 (e2fsck)
sudo xfs_repair /dev/sdb1         # XFS
sudo btrfs check /dev/sdb         # Btrfs (read-only by default)
```

> Never run `fsck` on a mounted filesystem.

---

## Practice Lab

Use **loop devices** to experiment with real filesystems without touching physical disks.

```bash
# Create a 500 MB disk image and attach it
dd if=/dev/zero of=disk.img bs=1M count=500
sudo losetup -fP --show disk.img          # prints e.g. /dev/loop0

# Format, mount, use
sudo mkfs.ext4 /dev/loop0
sudo mkdir -p /mnt/lab
sudo mount /dev/loop0 /mnt/lab
df -h /mnt/lab

# Clean up
sudo umount /mnt/lab
sudo losetup -d /dev/loop0
rm disk.img
```

For multi-disk labs (LVM, RAID), create several images (`disk1.img`, `disk2.img`, ...) and attach each with `losetup`.

---

## Exercises

**Basic**
1. Create `~/lab/a/b/c` in one command, then create 5 files inside `c`.
2. Find all files larger than 10 MB under `/var`, suppressing permission errors.
3. Show the 5 largest directories in `/usr`.

**Intermediate**
4. Create a file with permissions `640` owned by you and group `users`. Explain who can do what.
5. Make a hard link and a symlink to a file. Delete the original and see what happens to each.
6. Show the inode number of a file, a hard link to it, and a symlink to it. Which match?
7. Create a directory where all new files inherit the group `dev` (setgid) and only owners can delete their files (sticky).

**Advanced**
8. Create a loop-device ext4 filesystem, mount it, and add it to `/etc/fstab` using its UUID. Verify with `sudo mount -a`.
9. Build an LVM setup from two loop devices, create a 200 MB LV, then extend it by 100 MB online.
10. Create a RAID 1 array from two loop devices, mark one disk failed (`mdadm --fail`), and watch `/proc/mdstat`.
11. Encrypt a loop device with LUKS, mount it, write a file, close it, and confirm the data is unreadable without the passphrase.
12. Set an ACL so a second user can read but not write a file, then verify with `getfacl`.
13. Fill a small filesystem with thousands of empty files until `df -i` shows 100% inode use while `df -h` shows free space.

---

## Cheat Sheet

```text
NAVIGATE     pwd  ls -lah  cd  tree  find  locate
MANAGE       cp -r  mv  rm -r  mkdir -p  touch  ln -s
VIEW         cat  less  head  tail -f  stat  file
SEARCH       find / -name X   grep -rn X dir
SPACE        df -h  df -i  du -sh *  ncdu
PERMS        chmod 755  chown u:g  umask  setfacl  chattr
DISKS        lsblk -f  blkid  fdisk  mkfs.ext4  mount  umount  findmnt
PERSIST      /etc/fstab  (test: mount -a)
LVM          pvcreate  vgcreate  lvcreate  lvextend -r
RAID         mdadm --create  /proc/mdstat
ENCRYPT      cryptsetup luksFormat / open / close
DEBUG        lsof  fuser  dmesg  iostat  strace  smartctl  fsck
```

**Permission quick reference**

| Octal | Symbolic | Typical use |
|---|---|---|
| `644` | `rw-r--r--` | Regular files |
| `600` | `rw-------` | Private files, SSH keys |
| `755` | `rwxr-xr-x` | Directories, scripts |
| `700` | `rwx------` | Private directories |
| `1777` | `rwxrwxrwt` | Shared temp dirs (`/tmp`) |

---

## Learning Path

| Week | Focus |
|---|---|
| **1** | Hierarchy, navigation, file commands, permissions |
| **2** | Links, inodes, `find`/`grep`, mounting, `fstab` |
| **3** | Partitioning, `mkfs`, `fsck`, ACLs, quotas |
| **4** | LVM, RAID, LUKS encryption |
| **Beyond** | Btrfs/ZFS snapshots, VFS internals, `debugfs`, performance tuning, backups |

### Further reading

- `man hier`, `man fstab`, `man mount`, `man chmod`, `man 7 inode`
- Linux Filesystem Hierarchy Standard (FHS)
- Your distro's wiki (Arch Wiki is excellent even for non-Arch users)

> Citations and resource names above are from memory. Please verify them, as I can't search or check sources here.