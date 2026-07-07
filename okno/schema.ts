import type { Schema } from "okno"

export default {
	"pages": {
		"about": {
			"name": "About",
			"fields": {
				"title": {
					"type": "string"
				},
				"content": {
					"type": "richtext"
				},
				"kdoMePritahuje": {
					"type": "enum",
					"options": [
						{
							"name": "Pupunka",
							"value": "laska"
						},
						{
							"name": "Holky",
							"value": "girls"
						}
					],
					"label": "Kdo mě přitahuje",
					"required": true
				}
			},
			"url": "/about"
		},
		"home": {
			"name": "Home",
			"fields": {
				"plainDivider": {
					"type": "divider",
					"label": "Plain text"
				},
				"text": {
					"type": "string",
					"label": "Normal"
				},
				"bio": {
					"type": "string",
					"multiline": true,
					"label": "Textarea"
				},
				"tags": {
					"type": "string",
					"multiple": true,
					"label": "Multiple",
					"required": true
				},
				"notes": {
					"type": "string",
					"multiline": true,
					"multiple": true,
					"label": "Multiple textarea"
				},
				"richtextDivider": {
					"type": "divider",
					"label": "Formatted text"
				},
				"richtext": {
					"type": "richtext",
					"features": [
						"bold",
						"italic",
						"underline",
						"strike",
						"code",
						"link",
						"h1",
						"h2",
						"h3",
						"h4",
						"h5",
						"h6",
						"bulletList",
						"orderedList",
						"blockquote",
						"codeBlock",
						"horizontalRule",
						"textAlign",
						"media",
						"embed",
						"table"
					]
				},
				"numberDivider": {
					"type": "divider",
					"label": "Number"
				},
				"count": {
					"type": "number",
					"label": "Normal"
				},
				"scores": {
					"type": "number",
					"multiple": true,
					"label": "Multiple",
					"max": 1000
				},
				"toggleDivider": {
					"type": "divider",
					"label": "Toggle"
				},
				"featured": {
					"type": "boolean",
					"label": "Toggle"
				},
				"dateDivider": {
					"type": "divider",
					"label": "Date"
				},
				"published": {
					"type": "date",
					"label": "Date"
				},
				"optionDivider": {
					"type": "divider",
					"label": "Option"
				},
				"option": {
					"type": "enum",
					"options": [
						{
							"name": "Small",
							"value": "sm"
						},
						{
							"name": "Medium",
							"value": "md"
						},
						{
							"name": "Large",
							"value": "lg"
						}
					],
					"label": "Option"
				},
				"colorDivider": {
					"type": "divider",
					"label": "Color"
				},
				"brand": {
					"type": "color",
					"label": "Color"
				},
				"mediaDivider": {
					"type": "divider",
					"label": "Media"
				},
				"cover": {
					"type": "media",
					"accept": [
						"image"
					],
					"label": "Image"
				},
				"document": {
					"type": "media",
					"accept": [
						"document"
					],
					"label": "PDF"
				},
				"gallery": {
					"type": "media",
					"accept": [
						"image"
					],
					"multiple": true,
					"label": "Multiple images"
				},
				"files": {
					"type": "media",
					"multiple": true,
					"label": "Multiple files"
				},
				"linkDivider": {
					"type": "divider",
					"label": "Link"
				},
				"primaryLink": {
					"type": "link",
					"label": "Link"
				},
				"externalLink": {
					"type": "link",
					"label": "Link external"
				},
				"navLinks": {
					"type": "link",
					"multiple": true,
					"label": "Multiple links"
				},
				"referenceDivider": {
					"type": "divider",
					"label": "Reference"
				},
				"category": {
					"type": "reference",
					"collection": "category",
					"label": "Reference"
				},
				"featuredArticles": {
					"type": "reference",
					"collection": "articles",
					"multiple": true,
					"label": "Reference multiple"
				},
				"blockDivider": {
					"type": "divider",
					"label": "Block"
				},
				"hero": {
					"type": "block",
					"block": "card",
					"label": "Block"
				},
				"cards": {
					"type": "block",
					"block": "card",
					"multiple": true,
					"label": "Block multiple"
				}
			},
			"url": "/"
		},
		"test2": {
			"name": "Test2",
			"fields": {},
			"url": "/test2"
		},
		"test3": {
			"name": "test3",
			"fields": {},
			"url": "/test3"
		},
		"test4": {
			"name": "test4",
			"fields": {},
			"url": "/test4"
		},
		"testing": {
			"name": "Testing",
			"fields": {},
			"url": "/testing"
		}
	},
	"collections": {
		"articles": {
			"name": "Articles",
			"fields": {
				"cover": {
					"type": "media",
					"accept": [
						"image"
					],
					"required": true
				},
				"title": {
					"type": "string",
					"required": true
				},
				"content": {
					"type": "richtext"
				},
				"slug": {
					"type": "slug",
					"from": "title",
					"required": true
				},
				"category": {
					"type": "reference",
					"collection": "category",
					"required": true
				}
			},
			"drafts": true,
			"url": "/blog/[slug]",
			"order": [
				"a-pricing-model-with-two-ceilings",
				"how-drafts-and-publishing-coexist",
				"css-anchor-positioning-in-production",
				"letting-ai-write-your-content-safely",
				"building-a-cms-that-lives-on-your-own-site",
				"local-first-content-editing",
				"media-handling-that-just-works",
				"designing-an-editor-that-disappears",
				"notes-from-a-solo-founder",
				"one-command-to-install-anything",
				"reference-fields-without-the-pain",
				"shipping-the-editor-to-every-framework",
				"squircles-superellipses-and-corner-shape",
				"the-case-against-headless-complexity",
				"the-mcp-explained-simply",
				"the-spread-to-edit-pattern",
				"type-that-breathes-our-font-choices",
				"view-transitions-for-live-reordering",
				"what-we-learned-dogfooding-our-own-tool",
				"why-we-chose-git-as-the-backend"
			]
		},
		"category": {
			"name": "Category",
			"fields": {
				"title": {
					"type": "string",
					"required": true
				},
				"slug": {
					"type": "slug",
					"from": "title",
					"required": true
				},
				"text": {
					"type": "string",
					"label": "Description"
				}
			},
			"order": [
				"culture",
				"engineering",
				"design",
				"field-notes"
			]
		}
	},
	"blocks": {
		"card": {
			"name": "Card",
			"fields": {
				"title": {
					"type": "string"
				},
				"subtitle": {
					"type": "string"
				},
				"media": {
					"type": "media",
					"label": "Cover"
				}
			}
		},
		"tulinka": {
			"name": "Tulinka",
			"fields": {
				"boolean": {
					"type": "boolean",
					"label": "Toggle"
				}
			}
		}
	},
	"globals": {
		"testing": {
			"name": "Testing",
			"fields": {}
		},
		"hello": {
			"name": "Hello",
			"fields": {}
		},
		"hoho": {
			"name": "hoho",
			"fields": {}
		}
	},
	"layout": {
		"pages": [
			"about",
			"home",
			"test2",
			"test4",
			"test3"
		],
		"blocks": [
			"card",
			"tulinka",
			"pupunka",
			"pankuka"
		],
		"collections": [
			"category",
			"articles"
		],
		"globals": [
			"hello",
			"testing"
		]
	},
	"strings": {
		"welcome": {
			"slots": {
				"name": "text"
			}
		},
		"cart.items": {
			"slots": {
				"count": "count"
			}
		}
	},
	"locales": {
		"default": "en",
		"supported": [
			{
				"id": "en",
				"name": "English",
				"slug": "en"
			},
			{
				"id": "es",
				"name": "Español",
				"slug": "es"
			}
		]
	}
} satisfies Schema
