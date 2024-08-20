
# ECC LOG

Legacy ECC LOG in MS Access and OneNote suffered from freezing, duplicate and lost data, and observer access.
Created a web service allowing users to easily manage the ECC LOG.
Features such as ReadOnly/Write Access, Edit Logs, 'Locking' Cells, etc. 

This version of the ECC LOG is a robust application designed to accurately track changes to log items by field, user, and timestamp. It provides a seamless and conflict-free editing experience, ensuring multiple users can edit information without interfering with each other. The application also offers real-time visibility into who is currently editing a cell. Access control is enforced so that only users with proper credentials can edit items. The user interface is designed to be intuitive and easy to use for anyone.

## Authors

- [@hon0r3d1 ](https://github.com/hon0r3d1)

# Update package list and install MySQL
sudo apt update && sudo apt install -y mysql-server

# Secure MySQL installation
sudo mysql_secure_installation

# Install phpMyAdmin
sudo apt install -y phpmyadmin

# Install MinIO
wget https://dl.min.io/server/minio/release/linux-amd64/minio
chmod +x minio
sudo mv minio /usr/local/bin/

# Install MinIO Client (mc)
wget https://dl.min.io/client/mc/release/linux-amd64/mc
chmod +x mc

sudo mv mc /usr/local/bin/

# Install AWS SDK for PHP:
composer require aws/aws-sdk-php

# If Missing PHP Extensions
sudo apt update \
sudo apt install php-curl php-xml\
sudo service apache2 restart\
composer require aws/aws-sdk-php


# Clone the repository
git clone https://github.com/your-repo.git && cd your-repo

# Start MySQL service
sudo service mysql start

# (Optional) Start Apache service if using phpMyAdmin with Apache
sudo service apache2 start
## Configuration

After installing MinIO, configure it as follows:

```bash
# Start MinIO Server
minio server /mnt/data

# Change Default Credentials
export MINIO_ROOT_USER=newusername
export MINIO_ROOT_PASSWORD=newpassword
# Restart MinIO with the new credentials
minio server /mnt/data

# Configure MinIO Client (`mc`)
mc alias set myminio http://localhost:9000 newusername newpassword

# Access MinIO WebUI at:
# URL: http://localhost:43497
# User: newusername
# Pass: newpassword

## Features

- Light/dark mode toggle
- Live previews
- Computer View**
- Mobile View**


## Database Documentation
The Oppenheimer database consists of four tables: accounts, changes_log, rev1, and images. Below is an overview of each table and its purpose:

#rev1

The rev1 table is the central table in the database and contains detailed records from the ECC Table. It holds the majority of the informative data used across the application. Each row in this table represents an item with comprehensive attributes and is essential for the application's core functionality.

#accounts

The accounts table is designed to manage user authentication and privileges. It includes three columns: username, password, and type. This table is primarily used by the login.php file to authenticate users. The different account types are:

    Default View (Read-Only): Users who are not logged in have read-only access to the site.
    Normal User: Users with this account type can edit most entries in the rev1 table and perform add/delete operations.
    Admin User: Users with this account type have all the permissions of normal users, with additional capabilities to lock or unlock fields in the ECC LOG application. (Note: The lock/unlock feature is not detailed here.)

#changes_log

The changes_log table tracks changes made to the data within the database. It records information such as the timestamp of changes, the user who made the change, and the nature of the modification. This helps in auditing and monitoring data alterations.

#images

The images table is used to manage image files associated with the database entries. It stores metadata about each image, such as file names, paths, and related item references. This table ensures that images are correctly linked to their respective records and can be retrieved or managed as needed by the application.
