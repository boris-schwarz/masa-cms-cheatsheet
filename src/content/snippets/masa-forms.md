---
title: "Masa Forms"
description: "How to change client side form event listeners"
language: "cfscript"
---

Mura.DisplayObject.Form.reopen({

	// triggered after the form has rendered on the browser
	onAfterRender: function() {
		var form_container = this.context.targetEl;
		var the_form = m(form_container).find('form');

		console.log('afterRender triggered');

		// This is where you register your custom form listeners
		m('button.form-submit').on('click', function(event) {
			console.log('Form button clicked!')
			console.log(event.target.form);
		});
	},

	// triggered when the form has been submitted
	// before processing/validation begins
	onSubmit: function () {
		var the_button = event.target;
		var the_form = the_button.form;

		console.log('onSubmit triggered');
		console.log(the_button);
		console.log(the_form);

		// do some logic here

		// return true if you want to continue, or false if you wish to stop processing
		return true;
	},

	// triggered after submit, and form has errors
	onAfterErrorRender: function() {
		var resp = JSON.parse(event.currentTarget.response);
		var errors = resp.data.errors;

		console.log('afterErrorRender triggered');
		console.log(errors);
	},

	// triggered after successful form submit (no errors)
	onAfterResponseRender: function () {
		var response_container = this.context.targetEl;

		console.log('afterResponseRender triggered');
		console.log(response_container);
	}

});

// From https://gist.github.com/stevewithington/24732aec18f949f20c5ca7d402e96420
