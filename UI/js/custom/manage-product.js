var productModal = $("#productModal");

/* ----------------------------------------------------
      LOAD PRODUCT LIST ON PAGE LOAD
---------------------------------------------------- */
$(function () {
    $.get(productListApiUrl, function (response) {
        if (response) {
            var table = '';
            $.each(response, function (index, product) {

                table +=
                    '<tr data-id="' + product.product_id +
                    '" data-name="' + product.name +
                    '" data-unit="' + product.uom_id +
                    '" data-price="' + product.price_per_unit + '">' +

                        '<td>' + product.name + '</td>' +
                        '<td>' + product.uom_name + '</td>' +
                        '<td>' + product.price_per_unit + '</td>' +

                        '<td>' +
                            '<span class="btn btn-xs btn-info edit-product">Edit</span> ' +
                            '<span class="btn btn-xs btn-danger delete-product">Delete</span>' +
                        '</td>' +

                    '</tr>';
            });

            $("table").find('tbody').empty().html(table);
        }
    });
});


/* ----------------------------------------------------
      SAVE / UPDATE PRODUCT
---------------------------------------------------- */
$("#saveProduct").on("click", function () {

    var data = $("#productForm").serializeArray();

    var requestPayload = {
        product_id: $("#id").val(), // For update
        product_name: null,
        uom_id: null,
        price_per_unit: null
    };

    for (var i = 0; i < data.length; ++i) {
        var element = data[i];

        switch (element.name) {
            case 'name':
                requestPayload.product_name = element.value;
                break;

            case 'uoms':
                requestPayload.uom_id = element.value;
                break;

            case 'price':
                requestPayload.price_per_unit = element.value;
                break;
        }
    }

    // Frontend validation
    if (!requestPayload.product_name || requestPayload.product_name.trim() === "") {
        alert("Product name is required.");
        return;
    }

    if (!requestPayload.uom_id || requestPayload.uom_id === "") {
        alert("Please select a Unit (UOM).");
        return;
    }

    if (!requestPayload.price_per_unit || requestPayload.price_per_unit <= 0) {
        alert("Invalid price.");
        return;
    }

    // Update if product exists
    if (requestPayload.product_id && requestPayload.product_id !== "0") {
        callApi("POST", productUpdateApiUrl, {
            'data': JSON.stringify(requestPayload)
        });
    }

    // Insert new product
    else {
        callApi("POST", productSaveApiUrl, {
            'data': JSON.stringify(requestPayload)
        });
    }
});


/* ----------------------------------------------------
            DELETE PRODUCT
---------------------------------------------------- */
$(document).on("click", ".delete-product", function () {

    var tr = $(this).closest('tr');
    var data = { product_id: tr.data('id') };

    var isDelete = confirm("Are you sure to delete " + tr.data('name') + "?");

    if (isDelete) {
        callApi("POST", productDeleteApiUrl, data);
    }
});


/* ----------------------------------------------------
            EDIT PRODUCT
---------------------------------------------------- */
$(document).on("click", ".edit-product", function () {

    var tr = $(this).closest('tr');

    $("#id").val(tr.data('id'));
    $("#name").val(tr.data('name'));
    $("#uoms").val(tr.data('unit'));
    $("#price").val(tr.data('price'));

    productModal.find('.modal-title').text("Edit Product");
    $("#productModal").modal("show");
});


/* ----------------------------------------------------
            RESET MODAL
---------------------------------------------------- */
productModal.on('hide.bs.modal', function () {
    $("#id").val('0');
    $("#name").val('');
    $("#uoms").val('');
    $("#price").val('');
    productModal.find('.modal-title').text('Add New Product');
});


/* ----------------------------------------------------
            LOAD UOM LIST IN DROPDOWN
---------------------------------------------------- */
productModal.on('show.bs.modal', function () {

    $.get(uomListApiUrl, function (response) {
        if (response) {
            var options = '<option value="">--Select--</option>';

            $.each(response, function (index, uom) {
                options += '<option value="' + uom.uom_id + '">' + uom.uom_name + '</option>';
            });

            $("#uoms").empty().html(options);
        }
    });

});
