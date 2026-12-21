#!/bin/sh

NAME=my-redmine-issues@github.emkas
DEST="~/.local/share/gnome-shell/extensions/$NAME"

# Expand tilde in destination
DEST_EXPANDED=$(eval echo $DEST)

# Check for -c flag to compile schemas
COMPILE_SCHEMAS=false
for arg in "$@"; do
    if [ "$arg" = "-c" ]; then
        COMPILE_SCHEMAS=true
        break
    fi
done

rm -rf "$DEST_EXPANDED"
cp -r "$NAME" "$DEST_EXPANDED"

if [ "$COMPILE_SCHEMAS" = true ]; then
    echo "Compiling schemas..."
    glib-compile-schemas "$DEST_EXPANDED/schemas"
else
    echo "Skipping schema compilation."
fi

echo "Done. Please restart GNOME Shell (Alt+F2, r, Enter) or log out and log back in."
