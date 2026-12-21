#!/bin/sh
NAME=my-redmine-issues@github.emkas
cd $NAME
zip -r $NAME.zip *
cd ..
mv $NAME/$NAME.zip .

