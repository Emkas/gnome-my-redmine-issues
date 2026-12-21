const { Clutter, St } = imports.gi;
const PopupImageMenuItem = imports.ui.popupMenu.PopupImageMenuItem;

const Gettext = imports.gettext.domain('my-redmine-issues');
const _ = Gettext.gettext;

var Commands = class {
    constructor() {
        this.commandMenuItems = [];

        this.refreshButton = this._addButton('view-refresh-symbolic', _('Refresh'));
        this.preferencesButton = this._addButton('preferences-system-symbolic', _('Preferences'));
        
        this.addIssueButton = this._addButton('list-add-symbolic', _('Add Issue'));
        this.markAllReadButton = this._addButton('edit-clear-all-symbolic', _('Mark All Read'));
        this.removeAllButton = this._addButton('list-remove-all-symbolic', _('Remove All Issues'));
        this.cleanIgnoreListButton = this._addButton('action-unavailable-symbolic', _('Clean Ignore List'));

        this._makeVisible();
    }

    sync() {
        this._makeVisible();
    }

    _makeVisible() {
        this.addIssueButton.visible = true;
        this.preferencesButton.visible = true;
        this.markAllReadButton.visible = true;
        this.removeAllButton.visible = true;
        this.refreshButton.visible = true;
        this.cleanIgnoreListButton.visible = true;
    }

    setMinWidth(width) {
        this.commandMenuItems.forEach(item => item.style = 'min-width:' + width + 'px');
    }

    _addButton(icon_name, label) {
        const menuItem = new PopupImageMenuItem(label, icon_name, {});
        this.commandMenuItems.push(menuItem);
        return menuItem;
    }

    destroy() {
        this.commandMenuItems.forEach(item => item.destroy());
    }

};
