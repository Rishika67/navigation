/*global QUnit*/

sap.ui.define([
	"app/navproject/controller/ProductsView.controller"
], function (Controller) {
	"use strict";

	QUnit.module("ProductsView Controller");

	QUnit.test("I should test the ProductsView controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
