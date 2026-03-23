sap.ui.define([
    "sap/ui/core/UIComponent",
    "app/navproject/model/models",
    "sap/ui/model/json/JSONModel"
], (UIComponent, models, JSONModel) => {
    "use strict";

    return UIComponent.extend("app.navproject.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            UIComponent.prototype.init.apply(this, arguments);

            // device model
            this.setModel(models.createDeviceModel(), "device");

            // ✔ Global Products Model
            const oProductsModel = new JSONModel("model/mockData/productsData.json");
            this.setModel(oProductsModel, "ProductsModel");

            // routing
            this.getRouter().initialize();
        }
    });
});