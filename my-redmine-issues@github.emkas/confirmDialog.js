const GObject = imports.gi.GObject;
const Clutter = imports.gi.Clutter;
const St = imports.gi.St;

const ModalDialog = imports.ui.modalDialog;

const Gettext = imports.gettext.domain('my-redmine-issues');
const _ = Gettext.gettext;

var ConfirmDialog = GObject.registerClass(
class ConfirmDialog extends ModalDialog.ModalDialog {

    _init(title, message, callback) {
        super._init();
        this._callback = callback;

        this.contentLayout.add(
            new St.Label({text: title, style_class: 'ri-dialog-subject'}));

        this.contentLayout.add(new St.Label({text: message, style_class: 'ri-dialog-message'}));

        this.setButtons([
            {label: _('Cancel'), action: () => this.close(), key: Clutter.KEY_Escape},
            {label: _('Ok'), action: () => this._onOkButton(), key: Clutter.KEY_Return}
        ]);
    }

    _onOkButton() {
        this._callback();
        this.close();
    }
});
