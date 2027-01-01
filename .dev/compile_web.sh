#!/bin/sh

cd ../
SRCDIR="$(pwd)"
DSTDIR="$SRCDIR/../a02_web_compil/"
cd ../
# echo $SRCDIR
# echo $DSTDIR

rm -rf $DSTDIR
cp -a $SRCDIR $DSTDIR
cd $DSTDIR
rm -rf .old *.disabled .git/ .dev/ README.md
# local links and notes are not for upload
find . -type l -exec rm -f {} +
# image sources are not for upload
find . -type f -iname '*.xcf' -exec rm -f {} +

find . -type f -iname "*.html" | while read -r INFILE
do
  echo "" ; echo ">>>>>>>>>>>>>>>>>>>>>>> Processing: $INFILE"
  OUTFILE="$INFILE"
  tidy -m --wrap no --hide-comments yes --tidy-mark no $INFILE
done

find . -type f -iname "*.css" | while read -r INFILE
do
  echo "" ; echo ">>>>>>>>>>>>>>>>>>>>>>> Processing: $INFILE"
  OUTFILE="$INFILE"
  csstidy $INFILE $OUTFILE
done
