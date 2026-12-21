const GLib = imports.gi.GLib;
const GObject = imports.gi.GObject;
const Gio = imports.gi.Gio;
const Gtk = imports.gi.Gtk;

const ExtensionUtils = imports.misc.extensionUtils;
const Me = ExtensionUtils.getCurrentExtension();

const Gettext = imports.gettext.domain(Me.metadata['gettext-domain']);
const _ = Gettext.gettext;

function init() {
    ExtensionUtils.initTranslations();
}

var RedmineIssuesPrefsWidget = GObject.registerClass(
class RedmineIssuesPrefsWidget extends Gtk.Box {

    _init() {
        super._init({orientation: Gtk.Orientation.VERTICAL, spacing: 0});

        this._settings = ExtensionUtils.getSettings();

        let notebook = new Gtk.Notebook();

        // General tab
        let generalTab = this._buildGeneralTab();
        let generalPage = new Gtk.ScrolledWindow({child: generalTab, vexpand: true, hexpand: true});

        // Display tab
        let displayTab = this._buildDisplayTab();
        let displayPage = new Gtk.ScrolledWindow({child: displayTab, vexpand: true, hexpand: true});

        // Filters tab
        let filtersTab = this._buildFiltersTab();
        let filtersPage = new Gtk.ScrolledWindow({child: filtersTab, vexpand: true, hexpand: true});

        notebook.append_page(generalPage, new Gtk.Label({label: _('General')}));
        notebook.append_page(displayPage, new Gtk.Label({label: _('Display')}));
        notebook.append_page(filtersPage, new Gtk.Label({label: _('Filters')}));

        this.append(notebook);
    }

    _buildGeneralTab() {
        let grid = new Gtk.Grid({row_spacing: 10, column_spacing: 10, margin_start: 10, margin_end: 10, margin_top: 10, margin_bottom: 10});

        let apiAccessKeyHelp = _('More information about authentication:') +
            ' <a href="http://www.redmine.org/projects/redmine/wiki/Rest_api#Authentication">Authentication</a>';
        grid.attach(new Gtk.Label({label: apiAccessKeyHelp, use_markup: true, halign: Gtk.Align.START, wrap: true}), 0, 0, 2, 1);

        grid.attach(new Gtk.Label({label: _('Redmine URL'), halign: Gtk.Align.END, xalign: 1.0}), 0, 1, 1, 1);
        let redmineURL = new Gtk.Entry({hexpand: true});
        grid.attach(redmineURL, 1, 1, 1, 1);
        this._settings.bind('redmine-url', redmineURL, 'text', Gio.SettingsBindFlags.GET | Gio.SettingsBindFlags.SET);
        redmineURL.connect('changed', () => this._refreshCurlHelp());

        grid.attach(new Gtk.Label({label: _('API access key'), halign: Gtk.Align.END, xalign: 1.0}), 0, 2, 1, 1);
        let apiAccessKey = new Gtk.Entry({hexpand: true});
        grid.attach(apiAccessKey, 1, 2, 1, 1);
        this._settings.bind('api-access-key', apiAccessKey, 'text', Gio.SettingsBindFlags.GET | Gio.SettingsBindFlags.SET);
        apiAccessKey.connect('changed', () => this._refreshCurlHelp());

        grid.attach(new Gtk.Label({label: _('Auto refresh (min)'), halign: Gtk.Align.END, xalign: 1.0}), 0, 3, 1, 1);
        let autoRefresh = Gtk.SpinButton.new_with_range(0, 60, 1);
        grid.attach(autoRefresh, 1, 3, 1, 1);
        this._settings.bind('auto-refresh', autoRefresh, 'value', Gio.SettingsBindFlags.GET | Gio.SettingsBindFlags.SET);

        // Store reference for curl help
        this._curlHelp = null;
        this._autoRefreshSpin = autoRefresh;

        return grid;
    }

    _buildDisplayTab() {
        let grid = new Gtk.Grid({row_spacing: 10, column_spacing: 10, margin_start: 10, margin_end: 10, margin_top: 10, margin_bottom: 10});
        let i = 0;

        this._addComboBox({
            tab: grid,
            items: {
                project: _('Project'),
                category: _('Category'),
                fixed_version: _('Target version'),
                tracker: _('Tracker'),
                priority: _('Priority'),
                status: _('Status'),
                assigned_to: _('Assigned To'),
                author: _('Author')
            },
            key: 'group-by', y: i++, x: 0,
            label: _('Group By')
        });

        this._addSwitch({tab: grid, key: 'desc-order', label: _('Descending Order'), y: i++, x: 0});
        this._addSwitch({tab: grid, key: 'show-status-item-status', label: _('Show Status'), y: i++, x: 0});
        this._addSwitch({tab: grid, key: 'show-status-item-assigned-to', label: _('Show Assigned To'), y: i++, x: 0});
        this._addSwitch({tab: grid, key: 'show-status-item-tracker', label: _('Show Tracker'), y: i++, x: 0});
        this._addSwitch({tab: grid, key: 'show-status-item-priority', label: _('Show Priority'), y: i++, x: 0});
        i = 0;

        this._addComboBox({
            tab: grid,
            items: {
                id: _('ID'),
                subject: _('Subject'),
                updated_on: _('Updated on'),
                done_ratio: _('Done Ratio'),
                project: _('Project'),
                category: _('Category'),
                fixed_version: _('Target version'),
                tracker: _('Tracker'),
                priority: _('Priority'),
                status: _('Status'),
                assigned_to: _('Assigned To'),
                author: _('Author')
            },
            key: 'order-by', y: i++, x: 2,
            label: _('Order By')
        });

        this._addSwitch({tab: grid, key: 'show-status-item-done-ratio', label: _('Show Done Ratio'), y: i++, x: 2});
        this._addSwitch({tab: grid, key: 'show-status-item-author', label: _('Show Author'), y: i++, x: 2});
        this._addSwitch({tab: grid, key: 'show-status-item-project', label: _('Show Project'), y: i++, x: 2});
        this._addSwitch({tab: grid, key: 'show-status-item-fixed-version', label: _('Show Target Version'), y: i++, x: 2});
        this._addSwitch({tab: grid, key: 'show-status-item-category', label: _('Show Category'), y: i++, x: 2});

        grid.attach(new Gtk.Label({label: _('Maximum width of Subject (px)'), halign: Gtk.Align.END, xalign: 1.0}), 0, i, 3, 1);
        let maxSubjectWidth = Gtk.SpinButton.new_with_range(300, 1000, 10);
        grid.attach(maxSubjectWidth, 3, i++, 1, 1);
        this._settings.bind('max-subject-width', maxSubjectWidth, 'value', Gio.SettingsBindFlags.GET | Gio.SettingsBindFlags.SET);

        grid.attach(new Gtk.Label({label: _('Minimum width of Menu Item (px)'), halign: Gtk.Align.END, xalign: 1.0}), 0, i, 3, 1);
        let minMenuItemWidth = Gtk.SpinButton.new_with_range(400, 1100, 10);
        grid.attach(minMenuItemWidth, 3, i++, 1, 1);
        this._settings.bind('min-menu-item-width', minMenuItemWidth, 'value', Gio.SettingsBindFlags.GET | Gio.SettingsBindFlags.SET);

        return grid;
    }

    _buildFiltersTab() {
        let grid = new Gtk.Grid({row_spacing: 10, column_spacing: 10, margin_start: 10, margin_end: 10, margin_top: 10, margin_bottom: 10});

        let filterHelp = _('Examples:') + '\n<i>status_id=1&amp;project_id=my-project</i>\n' +
            '<i>assigned_to_id=me&amp;status_id=open // You can add comments</i>\n' +
            _('More information:') + ' <a href="http://www.redmine.org/projects/redmine/wiki/Rest_Issues">Rest Issue</a>';
        grid.attach(new Gtk.Label({label: filterHelp, use_markup: true, halign: Gtk.Align.START, wrap: true, max_width_chars: 50}), 0, 0, 4, 1);

        let filtersData = this._settings.get_strv('filters');
        this._filtersBuffer = new Gtk.TextBuffer();
        let filtersTextView = new Gtk.TextView({buffer: this._filtersBuffer, wrap_mode: Gtk.WrapMode.WORD, vexpand: true, hexpand: true});
        // Set initial text
        this._filtersBuffer.set_text(filtersData.join('\n'), -1);
        let filtersScroll = new Gtk.ScrolledWindow({child: filtersTextView, vexpand: true, hexpand: true});
        filtersScroll.set_size_request(300, 200);

        this._filtersBuffer.connect('changed', () => this._filtersChanged());
        grid.attach(filtersScroll, 0, 1, 4, 1);

        grid.attach(new Gtk.Label({label: _('For check filter use:'), halign: Gtk.Align.START}), 0, 2, 4, 1);
        this._curlHelp = new Gtk.Entry({hexpand: true, editable: false});
        grid.attach(this._curlHelp, 0, 3, 4, 1);
        this._refreshCurlHelp();

        return grid;
    }

    _refreshCurlHelp() {
        let url = this._settings.get_string('redmine-url');
        let key = this._settings.get_string('api-access-key');
        if (url && url.slice(-1) != '/')
            url += '/';
        if (url && key) {
            if (this._curlHelp)
                this._curlHelp.set_text('curl -H "X-Redmine-API-Key: ' + key + '" ' + url + 'issues.json?{Filter}');
        } else {
            if (this._curlHelp)
                this._curlHelp.set_text('');
        }
    }

    _filtersChanged() {
        let bounds = this._filtersBuffer.get_bounds();
        let text = this._filtersBuffer.get_text(bounds[0], bounds[1], false);
        let filtersData = [];
        if (text)
            filtersData = text.split('\n');
        this._settings.set_strv('filters', filtersData);
    }

    _addSwitch(params) {
        params.tab.attach(new Gtk.Label({label: params.label, halign: Gtk.Align.END, xalign: 1.0}), params.x, params.y, 1, 1);
        let sw = new Gtk.Switch({halign: Gtk.Align.END, valign: Gtk.Align.CENTER});
        params.tab.attach(sw, params.x + 1, params.y, 1, 1);
        this._settings.bind(params.key, sw, 'active', Gio.SettingsBindFlags.GET | Gio.SettingsBindFlags.SET);
    }

    _addComboBox(params) {
        let stringList = new Gtk.StringList();
        let keys = Object.keys(params.items);
        let values = Object.values(params.items);

        keys.forEach((k, idx) => {
            stringList.append(params.items[k]);
        });

        let dropdown = new Gtk.DropDown({
            model: stringList,
            hexpand: true
        });

        let currentKey = this._settings.get_string(params.key);
        let currentIdx = keys.indexOf(currentKey);
        dropdown.set_selected(currentIdx >= 0 ? currentIdx : 0);

        dropdown.connect('notify::selected-item', () => {
            let idx = dropdown.get_selected();
            if (idx >= 0 && idx < keys.length) {
                this._settings.set_string(params.key, keys[idx]);
            }
        });

        params.tab.attach(new Gtk.Label({label: params.label, halign: Gtk.Align.END, xalign: 1.0}), params.x, params.y, 1, 1);
        params.tab.attach(dropdown, params.x + 1, params.y, 1, 1);
    }

});

function buildPrefsWidget() {
    let w = new RedmineIssuesPrefsWidget();
    return w;
}
