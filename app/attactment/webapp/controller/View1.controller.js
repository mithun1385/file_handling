sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast",
  "sap/ui/thirdparty/jquery"
], function (Controller, MessageToast, jQuery) {
  "use strict";

  return Controller.extend("uploadimage.attactment.controller.View1", {

    onInit: function () {},

    onAfterItemAdded: function (oEvent) {
      var oItem = oEvent.getParameter("item");

      this._createEntity(oItem)
        .then((sId) => {
          this._uploadContent(oItem, sId);
        })
        .catch((err) => {
          console.error(err);
        });
    },

    _createEntity: function (oItem) {
      var oData = {
        mediaType: oItem.getMediaType(),
        filename: oItem.getFileName(),
        size: oItem.getFileObject().size
      };

      return new Promise(function (resolve, reject) {
        jQuery.ajax({
          url: "/odata/v4/attachments/Files",
          method: "POST",
          headers: { "Content-Type": "application/json" },
          data: JSON.stringify(oData)
        })
        .done((result) => resolve(result.ID))
        .fail((err) => reject(err));
      });
    },

    _uploadContent: function (oItem, sId) {
      var sUrl = "/odata/v4/attachments/Files(" + sId + ")/content";

      oItem.setUploadUrl(sUrl);

      var oUploadSet = this.byId("uploadSet");
      oUploadSet.setHttpRequestMethod("PUT");
      oUploadSet.uploadItem(oItem);
    },

    onUploadCompleted: function () {
      var oUploadSet = this.byId("uploadSet");
      oUploadSet.getBinding("items").refresh();
      MessageToast.show("Upload successful");
    }

  });
});