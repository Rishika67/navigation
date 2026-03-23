sap.ui.define([

    "sap/ui/core/mvc/Controller",

    "sap/ui/model/json/JSONModel",

    "sap/ui/model/Filter",

    "sap/ui/model/FilterOperator"

], function (Controller, JSONModel, Filter, FilterOperator) {

    "use strict";
 
    return Controller.extend("app.navproject.controller.ProductsView", {
 
        onInit() {

            var oModel = new JSONModel("/model/mockData/productsData.json");
            this.getView().setModel(oModel, "ProductsModel");

        },
 
        
 onSearch: function () {
            
            let sValue=this.getView().byId("_IDGenSearchField").getValue()
            var oList = this.byId("productsList");
            var oBinding = oList.getBinding("items");
            

            if (sValue.trim()) {
                var oFilter = new Filter("ProductName", FilterOperator.Contains, sValue.trim());
                oBinding.filter(oFilter);
            } else {
                oBinding.filter([]);
            }
        },
 
        onItemSelect: function (oEvent) {

            var sPath = oEvent.getParameter("listItem")
                              .getBindingContext("ProductsModel")
                              .getPath();
 
            var index = sPath.split("/")[2];
 
            this.getOwnerComponent()
                .getRouter()
                .navTo("ProductDetail", { index });

        }
 
    });

});

 