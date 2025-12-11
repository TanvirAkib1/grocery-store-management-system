/* ---------------------------------------------------------
   API ENDPOINTS
--------------------------------------------------------- */

var baseUrl = "http://127.0.0.1:5000/";

var productListApiUrl     = baseUrl + "getProducts";
var uomListApiUrl         = baseUrl + "getUOM";
var productSaveApiUrl     = baseUrl + "insertProduct";
var productUpdateApiUrl   = baseUrl + "updateProduct";
var productDeleteApiUrl   = baseUrl + "deleteProduct";

var orderListApiUrl       = baseUrl + "getAllOrders";
var orderSaveApiUrl       = baseUrl + "insertOrder";

var uomSaveApiUrl         = baseUrl + "insertUOM";   // NEW FEATURE

// Fake store API (unused now but safe to keep)
var productsApiUrl        = "https://fakestoreapi.com/products";


/* ---------------------------------------------------------
   GLOBAL API CALL WRAPPER
--------------------------------------------------------- */

function callApi(method, url, data) {
    $.ajax({
        method: method,
        url: url,
        data: data
    }).done(function(response) {
        window.location.reload();
    }).fail(function(err) {
        console.error("API ERROR →", err);
        alert("Something went wrong. Check console for details.");
    });
}


/* ---------------------------------------------------------
   CALCULATE ITEM TOTAL + GRAND TOTAL
--------------------------------------------------------- */

function calculateValue() {
    var total = 0;

    $(".product-item").each(function () {
        var qty   = parseFloat($(this).find('.product-qty').val()) || 0;
        var price = parseFloat($(this).find('#product_price').val()) || 0;

        var itemTotal = price * qty;

        $(this).find('#item_total').val(itemTotal.toFixed(2));
        total += itemTotal;
    });

    $("#product_grand_total").val(total.toFixed(2));
}


/* ---------------------------------------------------------
   PARSERS → CLEAN DATA FOR UI RENDERING
--------------------------------------------------------- */

function orderParser(order) {
    return {
        id: order.order_id,
        date: order.datetime,           // Already formatted by backend
        orderNo: order.order_id,
        customerName: order.customer_name,
        cost: parseFloat(order.total)
    };
}

function productParser(product) {
    return {
        id: product.product_id,
        name: product.name,
        unit: product.uom_name,
        price: product.price_per_unit
    };
}

function productDropParser(product) {
    return {
        id: product.product_id,
        name: product.name
    };
}


/* ---------------------------------------------------------
   OPTIONAL: ENABLE BOOTSTRAP TOOLTIP
--------------------------------------------------------- */

// $(function () {
//     $('[data-toggle="tooltip"]').tooltip();
// });
