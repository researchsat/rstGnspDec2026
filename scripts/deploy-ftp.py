#!/usr/bin/env python3
"""Upload the static export (out/) to the FTP host.

Usage:  npm run export && python3 scripts/deploy-ftp.py

The password is asked for at the prompt (or read from FTP_PASSWORD) and is
never stored. Host, user and remote folder can be overridden with FTP_HOST,
FTP_USER and FTP_REMOTE_DIR. Nothing on the server is deleted: files with the
same name are overwritten, everything else is left alone.
"""
import ftplib
import getpass
import os
import socket
import sys

HOST = os.environ.get("FTP_HOST", "ftp.micrgravity.com")
USER = os.environ.get("FTP_USER", "u177591395.devUpload2")
REMOTE = os.environ.get("FTP_REMOTE_DIR", "/home/u177591395/domains/micrgravity.com/public_html")
LOCAL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "out")


def connect(password):
    try:
        socket.getaddrinfo(HOST, 21)
    except socket.gaierror:
        sys.exit(
            f"The host name {HOST} does not resolve (no DNS record). Check the domain, "
            "or use the server's IP address from your hosting panel: FTP_HOST=<ip> npm run deploy"
        )
    try:
        ftp = ftplib.FTP_TLS(HOST, timeout=30)
        ftp.login(USER, password)
        ftp.prot_p()
        print("Connected with TLS.")
        return ftp
    except ftplib.error_perm:
        raise
    except Exception as e:  # server without TLS support
        print(f"TLS connection failed ({e}).")
        if input("Connect without encryption instead? [y/N] ").strip().lower() != "y":
            sys.exit("Stopped.")
        ftp = ftplib.FTP(HOST, timeout=30)
        ftp.login(USER, password)
        return ftp


def cd_remote(ftp):
    # Sub-FTP accounts are often jailed to their own folder, so the absolute
    # path may not exist from their point of view.
    try:
        ftp.cwd(REMOTE)
        return
    except ftplib.error_perm:
        pass
    print(f"Could not open {REMOTE}; staying in the account's home folder: {ftp.pwd()}")


def ensure_dir(ftp, name):
    try:
        ftp.mkd(name)
    except ftplib.error_perm:
        pass  # already exists


def main():
    local = os.path.normpath(LOCAL)
    if not os.path.isfile(os.path.join(local, "index.html")):
        sys.exit("out/index.html not found. Run `npm run export` first.")

    password = os.environ.get("FTP_PASSWORD") or getpass.getpass(f"FTP password for {USER}@{HOST}: ")
    ftp = connect(password)
    cd_remote(ftp)
    base = ftp.pwd()

    existing = ftp.nlst()
    print(f"\nRemote folder {base} currently holds {len(existing)} item(s):")
    for name in sorted(existing)[:40]:
        print("  ", name)
    blockers = [n for n in existing if os.path.basename(n).lower() in ("index.php", "default.php")]
    if blockers:
        print(f"\nNote: {', '.join(blockers)} may be served instead of index.html. Remove it in the hosting file manager if the old page still shows.")

    files = []
    for root, _dirs, names in os.walk(local):
        for n in names:
            if n == ".DS_Store":
                continue
            files.append(os.path.relpath(os.path.join(root, n), local))
    files.sort()
    if input(f"\nUpload {len(files)} files here, overwriting files with the same name? [y/N] ").strip().lower() != "y":
        sys.exit("Stopped. Nothing uploaded.")

    made = set()
    for i, rel in enumerate(files, 1):
        parts = rel.split(os.sep)
        for depth in range(1, len(parts)):
            d = "/".join(parts[:depth])
            if d not in made:
                ensure_dir(ftp, base.rstrip("/") + "/" + d)
                made.add(d)
        with open(os.path.join(local, rel), "rb") as fh:
            ftp.storbinary("STOR " + base.rstrip("/") + "/" + "/".join(parts), fh)
        print(f"[{i}/{len(files)}] {rel}")

    ftp.quit()
    print("\nDone. Check https://micrgravity.com/")


if __name__ == "__main__":
    main()
