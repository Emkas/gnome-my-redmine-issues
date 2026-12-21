#!/bin/sh

NAME=my-redmine-issues@github.emkas
rm -rf ~/.local/share/gnome-shell/extensions/$NAME
cp -r $NAME ~/.local/share/gnome-shell/extensions/.
