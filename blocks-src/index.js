/**
 * Gutenberg block editor source for wm-dsgvo-newsletter-suite.
 *
 * Uses WordPress core globals — zero external CDN or npm build dependencies.
 */
( function ( wp ) {
	'use strict';

	var registerBlockType = wp.blocks.registerBlockType;
	var el = wp.element.createElement;
	var Fragment = wp.element.Fragment;
	var __ = wp.i18n.__;
	var useBlockProps = wp.blockEditor.useBlockProps;
	var InspectorControls = wp.blockEditor.InspectorControls;
	var PanelBody = wp.components.PanelBody;
	var TextControl = wp.components.TextControl;
	var TextareaControl = wp.components.TextareaControl;
	var SelectControl = wp.components.SelectControl;
	var ServerSideRender = wp.serverSideRender;

	registerBlockType( 'wm/dsgvo-newsletter', {
		title: __( 'DSGVO Newsletter-Formular', 'wm-dsgvo-newsletter-suite' ),
		description: __( 'Double-Opt-In Newsletter-Anmeldeformular mit Einwilligungs-Checkbox und lokalem Proof-of-Work.', 'wm-dsgvo-newsletter-suite' ),
		category: 'widgets',
		icon: 'email-alt',
		attributes: {
		    "title": {
		        "type": "string",
		        "default": "Newsletter abonnieren"
		    },
		    "description": {
		        "type": "string",
		        "default": ""
		    },
		    "list_id": {
		        "type": "string",
		        "default": ""
		    },
		    "legal_basis": {
		        "type": "string",
		        "default": "art_6_1_a"
		    },
		    "button_text": {
		        "type": "string",
		        "default": "Anmelden"
		    }
		},
		supports: { html: false, align: [ 'wide', 'full' ] },
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps();
			return el(
				Fragment,
				null,
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: __( 'Block-Einstellungen', 'wm-dsgvo-newsletter-suite' ), initialOpen: true },
						el( TextControl, {
							label: __( 'Überschrift', 'wm-dsgvo-newsletter-suite' ),
							value: attributes['title'] || '',
							onChange: function ( v ) { var next = {}; next['title'] = v; setAttributes( next ); },
						} ),
						el( TextareaControl, {
							label: __( 'Beschreibung', 'wm-dsgvo-newsletter-suite' ),
							value: attributes['description'] || '',
							onChange: function ( v ) { var next = {}; next['description'] = v; setAttributes( next ); },
						} ),
						el( TextControl, {
							label: __( 'Listen-ID (optional)', 'wm-dsgvo-newsletter-suite' ),
							value: attributes['list_id'] || '',
							onChange: function ( v ) { var next = {}; next['list_id'] = v; setAttributes( next ); },
						} ),
						el( SelectControl, {
							label: __( 'Rechtsgrundlage', 'wm-dsgvo-newsletter-suite' ),
							value: attributes['legal_basis'] || '',
							options: [ { label: __( 'Art. 6 Abs. 1 lit. a (Einwilligung)', 'wm-dsgvo-newsletter-suite' ), value: 'art_6_1_a' }, { label: __( 'Art. 6 Abs. 1 lit. b (Vertrag)', 'wm-dsgvo-newsletter-suite' ), value: 'art_6_1_b' } ],
							onChange: function ( v ) { var next = {}; next['legal_basis'] = v; setAttributes( next ); },
						} ),
						el( TextControl, {
							label: __( 'Button-Text', 'wm-dsgvo-newsletter-suite' ),
							value: attributes['button_text'] || '',
							onChange: function ( v ) { var next = {}; next['button_text'] = v; setAttributes( next ); },
						} )
					)
				),
				el(
					'div',
					blockProps,
					el( ServerSideRender, { block: 'wm/dsgvo-newsletter', attributes: attributes } )
				)
			);
		},
		save: function () { return null; },
	} );
} )( window.wp );
