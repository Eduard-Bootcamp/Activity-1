sap.ui.define([
		'sap/ui/core/mvc/Controller',
		'sap/ui/model/json/JSONModel',
		'sap/ui/model/BindingMode' 		//add
	], function(Controller, JSONModel, BindingMode) {
	"use strict";

	var PageController = Controller.extend("activity1.Page", {

		onInit: function () {

            var oFormModel = new JSONModel({
				SupplierName: "",
				Street		: "",
				HouseNumber	: "",
				ZIPCode		: "",
				City		: "",
				Country		: ""		
			
			});
			
            oFormModel.setDefaultBindingMode(BindingMode.TwoWay);
            this.getView().setModel(oFormModel, "formData");

			// set explored app's demo model on this sample
			var oModel = new JSONModel(sap.ui.require.toUrl("sap/ui/demo/mock/supplier.json"));
			//oModel.setDefaultBindingMode(sap.ui.model.BindingMode.TwoWay);
			this.getView().setModel(oModel);

			this.getView().bindElement("/SupplierCollection/0");

		},
		
		onClear: function () {
			var oModel = this.getView().getModel("formData");
   		 	oModel.setData({ 				// Reset data sa model
			SupplierName: "",
			Street: "",
			HouseNumber: "",
			ZIPCode: "",
			City: "",
			Country: ""			
			});
		}
	});
		return PageController;

});