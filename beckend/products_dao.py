from sql_connection import get_sql_connection

# -------------------------------------------------------
#                  GET ALL PRODUCTS
# -------------------------------------------------------
def get_all_products(connection):
    cursor = connection.cursor()
    query = (
        "SELECT products.product_id, products.name, products.uom_id, "
        "products.price_per_unit, uom.uom_name "
        "FROM products INNER JOIN uom ON products.uom_id = uom.uom_id"
    )

    cursor.execute(query)
    response = []

    for (product_id, name, uom_id, price_per_unit, uom_name) in cursor:
        response.append({
            "product_id": product_id,
            "name": name,
            "uom_id": uom_id,
            "price_per_unit": price_per_unit,
            "uom_name": uom_name
        })

    return response


# -------------------------------------------------------
#                  INSERT NEW PRODUCT
# -------------------------------------------------------
def insert_new_product(connection, product):
    cursor = connection.cursor()

    query = (
        "INSERT INTO products "
        "(name, uom_id, price_per_unit) "
        "VALUES (%s, %s, %s)"
    )

    data = (
        product["product_name"],
        product["uom_id"],
        product["price_per_unit"]
    )

    cursor.execute(query, data)
    connection.commit()

    return cursor.lastrowid


# -------------------------------------------------------
#                  UPDATE PRODUCT
# -------------------------------------------------------
def update_product(connection, product):
    cursor = connection.cursor()

    query = (
        "UPDATE products "
        "SET name=%s, uom_id=%s, price_per_unit=%s "
        "WHERE product_id=%s"
    )

    data = (
        product["product_name"],
        product["uom_id"],
        product["price_per_unit"],
        product["product_id"]
    )

    cursor.execute(query, data)
    connection.commit()

    return cursor.rowcount


# -------------------------------------------------------
#                  DELETE PRODUCT
# -------------------------------------------------------
def delete_product(connection, product_id):
    cursor = connection.cursor()
    query = "DELETE FROM products WHERE product_id = %s"

    cursor.execute(query, (product_id,))
    connection.commit()

    return cursor.rowcount


# -------------------------------------------------------
#                  TESTING BLOCK
# -------------------------------------------------------
if __name__ == "__main__":
    connection = get_sql_connection()

    print("Product List:\n", get_all_products(connection))

    # Test Insert
    # print("Inserted Product ID:", insert_new_product(connection, {
    #     "product_name": "Test Item",
    #     "uom_id": 1,
    #     "price_per_unit": 99
    # }))

    # Test Update
    # print("Rows Updated:", update_product(connection, {
    #     "product_id": 1,
    #     "product_name": "Updated Name",
    #     "uom_id": 2,
    #     "price_per_unit": 45
    # }))

    # Test Delete
    # print("Rows Deleted:", delete_product(connection, 10))
