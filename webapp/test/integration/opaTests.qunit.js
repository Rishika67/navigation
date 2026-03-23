/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["app/navproject/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
