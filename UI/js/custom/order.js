var productPrices = {};

$(function () {

    // Load products for dropdown
    $.get(productListApiUrl, function (response) {

        if (response) {
            var options = '<option value="">--Select--</option>';
            productPrices = {};

            response.forEach(product => {
                options += `<option value="${product.product_id}">${product.name}</option>`;
                productPrices[product.product_id] = product.price_per_unit;
            });

            $(".cart-product").html(options);
        }
    });

});


/* ---------------------------------------
      ADD NEW ROW
----------------------------------------*/
$("#addMoreButton").click(function () {

    let newRow = $(".product-box").html();
    $(".product-box-extra").append(newRow);

    calculateValue();
});


/* ---------------------------------------
      REMOVE ROW
----------------------------------------*/
$(document).on("click", ".remove-row", function () {
    $(this).closest(".product-item").remove();
    calculateValue();
});


/* ---------------------------------------
      PRODUCT CHANGE
----------------------------------------*/
$(document).on("change", ".cart-product", function () {

    let id = $(this).val();
    let price = productPrices[id] || 0;

    let row = $(this).closest(".product-item");
    row.find(".product-price").val(price);
    row.find(".product-qty").val(1);

    calculateValue();
});


/* ---------------------------------------
      QUANTITY OR PRICE CHANGE
----------------------------------------*/
$(document).on("input", ".product-qty, .product-price", function () {
    calculateValue();
});


/* ---------------------------------------
      CALCULATE TOTALS
----------------------------------------*/
function calculateValue() {

    let grandTotal = 0;

    $(".product-item").each(function () {

        let price = parseFloat($(this).find(".product-price").val()) || 0;
        let qty   = parseFloat($(this).find(".product-qty").val()) || 0;

        let itemTotal = price * qty;

        $(this).find(".product-total").val(itemTotal.toFixed(2));

        grandTotal += itemTotal;
    });

    $("#product_grand_total").val(grandTotal.toFixed(2));
}


/* ---------------------------------------
      SAVE ORDER
----------------------------------------*/
$("#saveOrder").click(function () {

    let customerName = $("#customerName").val().trim();

    if (customerName === "") {
        alert("Customer name is required!");
        return;
    }

    let orderDetails = [];

    $(".product-item").each(function () {

        let product_id = $(this).find(".cart-product").val();
        let qty = $(this).find(".product-qty").val();
        let total = $(this).find(".product-total").val();

        if (!product_id) return;
        if (qty <= 0) return;

        orderDetails.push({
            product_id: product_id,
            quantity: qty,
            total_price: total
        });

    });

    if (orderDetails.length === 0) {
        alert("Please add at least one valid product!");
        return;
    }

    let payload = {
        customer_name: customerName,
        grand_total: $("#product_grand_total").val(),
        order_details: orderDetails
    };

    console.log("FINAL PAYLOAD → ", payload);

    $.ajax({
        method: "POST",
        url: orderSaveApiUrl,
        data: { data: JSON.stringify(payload) },
        success: function () {
            alert("Order Saved Successfully!");
            window.location.href = "index.html";
        },
        error: function (err) {
            console.error("ORDER SAVE ERROR →", err);
            alert("Something went wrong. Check console.");
        }
    });

});
