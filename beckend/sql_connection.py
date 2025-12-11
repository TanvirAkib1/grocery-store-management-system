import mysql.connector

# Global connection instance
__cnx = None


def get_sql_connection():
    """
    Returns a reusable MySQL connection.
    Ensures a single shared connection instance.
    """
    global __cnx

    if __cnx is None or not __cnx.is_connected():
        try:
            print("Opening MySQL connection...")

            __cnx = mysql.connector.connect(
                user='root',
                password='Akib@1234',
                host='127.0.0.1',
                database='gs'
            )

        except mysql.connector.Error as e:
            print("Error connecting to MySQL:", e)
            raise e

    return __cnx
