# My Redmine Issues

A GNOME Shell extension that allows you to monitor your Redmine issues directly from the top bar using the REST API.

## Features

- **Real-time Monitoring**: Keep track of your assigned Redmine issues without leaving your desktop.
- **Flexible Filtering**: Create and save custom filters to monitor specific projects or issue statuses.
- **Grouped View**: Organize issues by project or other criteria for better overview.
- **Quick Access**: Jump straight to the issue in your browser.
- **Customizable Display**: Control what information (status, priority, author, etc.) is visible in the menu.

## Installation

### From Source

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Emkas/gnome-my-redmine-issues.git
   cd gnome-my-redmine-issues
   ```

2. **Install the extension**:
   ```bash
   cp -r my-redmine-issues@github.emkas ~/.local/share/gnome-shell/extensions/.
   ```

3. **Activate the extension**:
   - **Restart GNOME Shell**:
     - On **X11**: Press `Alt+F2`, type `r`, and press `Enter`.
     - On **Wayland**: Log out and log back in.
   - **Enable the extension**: Use the **Extensions** app or **GNOME Tweaks**.

## Configuration

Once enabled, open the extension preferences to configure:
- **Redmine URL**: The base URL of your Redmine instance.
- **API Access Key**: Your personal API key for authentication.
- **Filters**: Define which issues to track (e.g., `assigned_to_id=me&status_id=open`).
- **Visuals**: Toggle visibility of priority, status, and other metadata.

## License

This project is based on original work by UshakovVasilii and has been modified for compatibility and personal use.
