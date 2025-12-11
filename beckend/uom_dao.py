from sql_connection import get_sql_connection

# -------------------------------------------------------
#                GET ALL UOMs
# -------------------------------------------------------
def get_uoms(connection):
    cursor = connection.cursor()
    query = "SELECT uom_id, uom_name FROM uom"
    cursor.execute(query)

    response = []
    for (uom_id, uom_name) in cursor:
        response.append({
            "uom_id": uom_id,
            "uom_name": uom_name
        })

    return response


# -------------------------------------------------------
#                INSERT NEW UOM
# -------------------------------------------------------
def insert_uom(connection, uom_name):
    cursor = connection.cursor()

    query = "INSERT INTO uom (uom_name) VALUES (%s)"
    cursor.execute(query, (uom_name,))

    connection.commit()
    return cursor.lastrowid

# Update the insert function to accept uom_code
def insert_uom(connection, uom_name, uom_code):
    cursor = connection.cursor()
    
    # Assuming your DB table has a column 'uom_code'
    query = "INSERT INTO uom (uom_name, uom_code) VALUES (%s, %s)"
    cursor.execute(query, (uom_name, uom_code))

    connection.commit()
    return cursor.lastrowid
# -------------------------------------------------------
#                TESTING (Optional)
# -------------------------------------------------------
if __name__ == '__main__':
    connection = get_sql_connection()

    # Test read
    print("UOM List:", get_uoms(connection))

    # Test insert
    # print("Inserted ID:", insert_uom(connection, "Cubic Meter"))
