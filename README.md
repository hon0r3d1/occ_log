
# Log Item Tracker

The Log Item Tracker is a robust application designed to accurately track changes to log items by field, user, and timestamp. It provides a seamless and conflict-free 
editing experience, ensuring multiple users can edit information without interfering with each other. The application also offers real-time visibility into who is 
currently editing a cell. Access control is enforced so that only users with proper credentials can edit items. The user interface is designed to be intuitive and easy
to use for anyone.


## Authors

- [@hon0r3d1 ](https://github.com/hon0r3d1)


## Installation

Install my-project with npm

```bash
  npm install my-project
  cd my-project
```
    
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
