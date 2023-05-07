$('#editor').trumbowyg({

  svgPath: "./img/icons.svg", // or a path like '/assets/my-custom-path/icons.svg'
  _hideButtonTexts: true,
  _prefix: 'custom-prefix',

  lang: "en",
  semantic: {
    'b': 'strong',
    'i': 'em',
    's': 'del',
    'strike': 'del'
    //'div': 'p'
  },
  mobile: true,
  fixedFullWidth: true,
  fixedBtnPane: true,
  changeActiveDropdownIcon: true,
  defaultLinkTarget: '_blank',
  resetCss: false,
  removeformatPasted: true,
  tagsToRemove: ['script', 'style'],
  _tagsToKeep: ['i', 'script[src]'],
  imageWidthModalEdit: false,
  urlProtocol: true,
  minimalLinks: false,
  autogrow: false,
  autogrowOnEnter: false,

  btnsDef: {
    // Customizable dropdowns
    align: {
      dropdown: ['justifyLeft', 'justifyCenter', 'justifyRight', 'justifyFull'],
      ico: 'justifyLeft'
    },
    image: {
      dropdown: ['insertImage', 'upload', 'base64', 'noembed'],
      ico: 'insertImage'
    },
    list: {
      dropdown: ['unorderedList', 'orderedList'],
      ico: 'orderedList'
    },
    heading: {
      dropdown: ['p', 'blockquote', 'h1', 'h2', 'h3', 'h4'],
      ico: 'h1'
    }
  },

  btns: [
    ['viewHTML'],
    ['heading'],
    ['strong', 'em', 'del'],
    ['superscript', 'subscript'],
    ['createLink', 'unlink'],
    ['unorderedList', 'orderedList'],
    ['table', 'image', 'removeformat'],
    ['fullscreen']
  ],

  plugins: {
    upload: {
      serverPath: 'https://api.imgur.com/3/image',
      fileFieldName: 'image',
      headers: {'Authorization': 'Client-ID 9e57cb1c4791cea'},
      urlPropertyName: 'data.link',
      imageWidthModalEdit: true
    },
    allowTagsFromPaste: {
      allowedTags: ['h4', 'p', 'br']
    },
    mention: {
      source: [
        {login: 'lucy', name: 'Lucy'},
        {login: 'jdoe', name: 'John Doe'},
        {login: 'mlisa', name: 'Mona Lisa'},
        {login: 'jcesar', name: 'Julius Cesarius'},
      ],
      formatDropdownItem: function (item) {
        return item.name + ' (' + item.login + ')';
      },
      formatResult: function (item) {
        return '@"' + item.name + '" ';
      }
    }
  }

})
.on('tbwinit tbwfocus tbwblur tbwchange tbwresize tbwpaste tbwopenfullscreen tbwclosefullscreen tbwclose', function (e) {
  console.log(e.type);
  if (e.type === "tbwchange") {
    console.log($('#editor').trumbowyg('html'));
  }
});