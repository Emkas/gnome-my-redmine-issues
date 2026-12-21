const GObject = imports.gi.GObject;
const Clutter = imports.gi.Clutter;
const St = imports.gi.St;

const ModalDialog = imports.ui.modalDialog;

const Gettext = imports.gettext.domain('my-redmine-issues');
const _ = Gettext.gettext;

var AddIssueDialog = GObject.registerClass(
class AddIssueDialog extends ModalDialog.ModalDialog {
    _init(callback) {
        super._init();
        this.callback = callback;

        let addIssueTitle = new St.Label({
            style_class: 'ri-dialog-subject',
            text: _("Enter issue id")
        });

        this.contentLayout.add(addIssueTitle);

        let issueEntry = new St.Entry();

        this._issueText = issueEntry.clutter_text;
        this.contentLayout.add(issueEntry);
        this.setInitialKeyFocus(this._issueText);

        this.setButtons([
            {label: _('Cancel'), action: () => this.close(), key: Clutter.KEY_Escape},
            {label: _('Ok'), action: () => this._onOkButton()}
        ]);

        this._issueText.connect('key-press-event', (o, e) => {
            let symbol = e.get_key_symbol();
            if (symbol == Clutter.KEY_Return || symbol == Clutter.KEY_KP_Enter) {
                this._onOkButton();
            }
        });
    }

    _onOkButton() {
        let text = this._issueText.get_text();
        if (text)
            text = text.replace(/[^0-9]/g, '');
        this.callback(text);
        this.close();
    }
});
