sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("githubbootcampui5.controller.MainView", {
        onClear: function () {
        var oView = this.getView();
    
    oView.byId("input0").setValue("");
    oView.byId("input1").setValue("");
    oView.byId("input2").setValue("");
    oView.byId("input1_copy").setValue("");
    oView.byId("input2_copy").setValue("");

    oView.byId("countrySelect").setSelectedKey("");
}
    });
});
