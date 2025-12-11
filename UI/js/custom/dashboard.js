$(function () {

    $.get(orderListApiUrl, function (response) {

        if (response) {
            let table = "";
            let totalCost = 0;

            response.forEach(order => {
                totalCost += parseFloat(order.total);

                table += `
                    <tr>
                        <td>${new Date(order.datetime).toUTCString()}</td>
                        <td>${order.order_id}</td>
                        <td>${order.customer_name}</td>
                        <td>${parseFloat(order.total).toFixed(2)} Rs</td>
                        <td>
                            <button class="btn btn-sm btn-info view-order" data-id="${order.order_id}">
                                View
                            </button>
                        </td>
                    </tr>`;
            });

            table += `
                <tr>
                    <td colspan="3" class="text-right"><b>Total</b></td>
                    <td><b>${totalCost.toFixed(2)} Rs</b></td>
                    <td></td>
                </tr>`;

            $("table tbody").html(table);
        }
    });
});



/* -------------------------------------------------
   VIEW ORDER DETAILS (FULLY FIXED VERSION)
---------------------------------------------------*/
$(document).on("click", ".view-order", function () {

    const order_id = $(this).data("id");

    $.get(orderListApiUrl, function (response) {

        const order = response.find(o => o.order_id == order_id);

        if (!order) {
            alert("Order not found!");
            return;
        }

        // Build modal header
        let html = `
            <h4>Order #${order.order_id}</h4>
            <p><b>Customer:</b> ${order.customer_name}</p>
            <p><b>Date:</b> ${new Date(order.datetime).toUTCString()}</p>
            <hr>
        `;

        // Start Table
        html += `
            <table class="table table-bordered">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Unit Price</th>
                        <th>Qty</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
        `;

        // FIXED: Loop through order_details (multiple items)
        order.order_details.forEach(item => {
            html += `
                <tr>
                    <td>${item.product_name}</td>
                    <td>${parseFloat(item.price_per_unit).toFixed(2)}</td>
                    <td>${item.quantity}</td>
                    <td>${parseFloat(item.total_price).toFixed(2)}</td>
                </tr>
            `;
        });

        html += `
                </tbody>
            </table>
        `;

        $("#orderDetailsBody").html(html);
        $("#orderDetailsModal").modal("show");
    });
});
