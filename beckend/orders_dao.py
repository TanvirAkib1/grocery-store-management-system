from datetime import datetime
from sql_connection import get_sql_connection


# -------------------------------------------------------
#                 INSERT ORDER
# -------------------------------------------------------
def insert_order(connection, order):
    cursor = connection.cursor()

    # Insert master order record
    order_query = (
        "INSERT INTO orders (customer_name, total, date) "
        "VALUES (%s, %s, %s)"
    )
    order_data = (
        order['customer_name'],
        order['grand_total'],
        datetime.now()
    )

    cursor.execute(order_query, order_data)
    order_id = cursor.lastrowid

    # Insert order detail records
    order_details_query = (
        "INSERT INTO order_details "
        "(order_id, product_id, quantity, total_price) "
        "VALUES (%s, %s, %s, %s)"
    )

    order_details_data = []
    for detail in order['order_details']:
        order_details_data.append([
            order_id,
            int(detail['product_id']),
            float(detail['quantity']),
            float(detail['total_price'])
        ])

    cursor.executemany(order_details_query, order_details_data)
    connection.commit()

    return order_id


# -------------------------------------------------------
#            GET INDIVIDUAL ORDER DETAILS
# -------------------------------------------------------
def get_order_details(connection, order_id):
    cursor = connection.cursor()

    query = (
        "SELECT order_details.order_id, order_details.quantity, order_details.total_price, "
        "products.name, products.price_per_unit "
        "FROM order_details "
        "LEFT JOIN products ON order_details.product_id = products.product_id "
        "WHERE order_details.order_id = %s"
    )

    cursor.execute(query, (order_id,))

    records = []
    for (oid, quantity, total_price, product_name, price_per_unit) in cursor:
        records.append({
            'order_id': oid,
            'quantity': quantity,
            'total_price': total_price,
            'product_name': product_name,
            'price_per_unit': price_per_unit
        })

    cursor.close()
    return records


# -------------------------------------------------------
#                GET ALL ORDERS
# -------------------------------------------------------
def get_all_orders(connection):
    cursor = connection.cursor()

    query = "SELECT order_id, customer_name, total, date FROM orders"
    cursor.execute(query)

    response = []
    for (order_id, customer_name, total, dt) in cursor:
        response.append({
            'order_id': order_id,
            'customer_name': customer_name,
            'total': total,
            'datetime': dt
        })

    cursor.close()

    # Attach order details inside each order
    for order in response:
        order['order_details'] = get_order_details(connection, order['order_id'])

    return response


# -------------------------------------------------------
#                TESTING (OPTIONAL)
# -------------------------------------------------------
if __name__ == '__main__':
    connection = get_sql_connection()

    print("All Orders:\n", get_all_orders(connection))
def get_all_orders(connection):
    cursor = connection.cursor()
    query = "SELECT order_id, customer_name, total, date FROM orders"
    cursor.execute(query)

    # Fetch ALL results immediately to free up the cursor
    orders_data = cursor.fetchall() 
    cursor.close()

    response = []
    # Now iterate over the data found
    for (order_id, customer_name, total, dt) in orders_data:
        response.append({
            'order_id': order_id,
            'customer_name': customer_name,
            'total': total,
            'datetime': dt,
            # Safe to call other queries now because the previous cursor is closed
            'order_details': get_order_details(connection, order_id)
        })

    return response
    # Test a new order
    # print(insert_order(connection, {
    #     'customer_name': 'John Doe',
    #     'grand_total': '500',
    #     'order_details': [
    #         {'product_id': 1, 'quantity': 2, 'total_price': 40},
    #         {'product_id': 3, 'quantity': 1, 'total_price': 20}
    #     ]
    # }))
