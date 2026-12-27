# XOM SharePoint

[![npm version](https://img.shields.io/npm/v/xom-sharepoint.svg)](https://www.npmjs.org/package/xom-sharepoint)
[![install size](https://packagephobia.now.sh/badge?p=xom-sharepoint)](https://packagephobia.now.sh/result?p=xom-sharepoint)
[![npm downloads](https://img.shields.io/npm/dm/xom-sharepoint.svg)](http://npm-stat.com/charts.html?package=xom-sharepoint)

HTTTP client based on [`axios`](https://github.com/axios/axios) to easily fetch SharePoint API. It is the ideal package to include in your [Vue](https://vuejs.org/) or [React](https://reactjs.org/) project, not integrated to **Angular** though.

## Installation

You can add the package to your project by running the respective command line of your favorite package manager:

```bash
# Using NPM:
$ npm install -P axios xom-sharepoint

# Using Yarn:
$ yarn add axios xom-sharepoint
```

Or, if you are not in a Node enviroment, you can use the bundled files in `dist/` folder or incorporate the CDN in your HTML file (with *axios* embeded):

```html
<script src="https://cdn.jsdelivr.net/npm/xom-sharepoint@latest/dist/xom-sharepoint.min.js"></script>
```

## Upload file names

`folder.uploadFile()` and `list.addAttachment()` remove the characters `~"#%&*:<>?\/|{}` from the supplied file name and trim surrounding whitespace. Both reject with a `TypeError` if the name becomes empty.

For example, `folder.uploadFile('Q#1.pdf', data)` uploads as `Q1.pdf` without overwriting an existing `Q1.pdf`. Passing `Q1.pdf` directly keeps the usual overwrite behavior.

<!--
======================================================
  Support Documentation:
======================================================

https://docs.microsoft.com/en-us/sharepoint/dev/sp-add-ins/working-with-lists-and-list-items-with-rest
https://docs.microsoft.com/en-us/sharepoint/dev/sp-add-ins/working-with-folders-and-files-with-rest

-->
