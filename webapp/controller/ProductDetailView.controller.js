sap.ui.define([

    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",

], function (Controller, JSONModel) {

    "use strict";
 
    return Controller.extend("app.navproject.controller.ProductDetailView", {
 
        onInit() {
             var oModel = new JSONModel("/model/mockData/productsData.json");
             this.getView().setModel(oModel, "ProductsModel");

             this.getOwnerComponent()
                 .getRouter()
                 .getRoute("ProductDetail")
                 .attachPatternMatched(this.onRouteMatched, this);

        },
 
        onRouteMatched: function (oEvent) {

            var index = oEvent.getParameter("arguments").index;
 
            this.getView().bindElement({
                path: "/products/" + index,
                model: "ProductsModel"

            });

        },
 
        onNavBack: function () {
            this.getOwnerComponent().getRouter().navTo("RouteProductsView");

        }
 
    });

});
 
 