const { Clutter, St } = imports.gi;
const PopupMenu = imports.ui.popupMenu;

const Gettext = imports.gettext.domain('redmine-issues');
const _ = Gettext.gettext;

var Commands = class {
    constructor() {
        this.commandMenuItem = new PopupMenu.PopupBaseMenuItem({reactive: false, can_focus: false});
        this.commandMenuItem.vertical = true;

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
        this.commandMenuItem.style = 'min-width:' + width + 'px';
    }

    _addButton(icon_name, label) {
        const box = new St.BoxLayout({ style_class: 'ri-command-button-row' });
        const icon = new St.Icon({ icon_name: icon_name, style_class: 'ri-issue-icon' });
        box.add_child(icon);
        box.add_child(new St.Label({ text: label }));
        const btn = new St.Button({ child: box, });
        btn.icon = icon; // keep reference for dynamic icon changes
        this.commandMenuItem.add_child(btn);
        return btn;
    }

    destroy() {
        this.commandMenuItem.destroy();
    }

};
