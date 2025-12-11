from flask import Flask, request, jsonify
from flask_cors import CORS
from sql_connection import get_sql_connection
import json
import products_dao
import orders_dao
import uom_dao

app = Flask(__name__)

# FULL CORS FIX
CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)

connection = get_sql_connection()

# ---------------------- UOM ----------------------
@app.route('/getUOM', methods=['GET'])
def get_uom():
    return jsonify(uom_dao.get_uoms(connection))

@app.route('/insertUOM', methods=['POST'])
def insert_uom():
    data = json.loads(request.form['data'])
    uom_id = uom_dao.insert_uom(connection, data['uom_name'])
    return jsonify({'uom_id': uom_id})

# ---------------------- PRODUCTS ----------------------
@app.route('/getProducts', methods=['GET'])
def get_products():
    return jsonify(products_dao.get_all_products(connection))

@app.route('/insertProduct', methods=['POST'])
def insert_product():
    data = json.loads(request.form['data'])
    product_id = products_dao.insert_new_product(connection, data)
    return jsonify({'product_id': product_id})

@app.route('/updateProduct', methods=['POST'])
def update_product():
    data = json.loads(request.form['data'])
    rows = products_dao.update_product(connection, data)
    return jsonify({'updated': rows})

@app.route('/deleteProduct', methods=['POST'])
def delete_product():
    product_id = request.form['product_id']
    rows = products_dao.delete_product(connection, product_id)
    return jsonify({'deleted': rows})

# ---------------------- ORDERS ----------------------
@app.route('/getAllOrders', methods=['GET'])
def get_all_orders():
    return jsonify(orders_dao.get_all_orders(connection))

@app.route('/insertOrder', methods=['POST'])
def insert_order():
    data = json.loads(request.form['data'])
    order_id = orders_dao.insert_order(connection, data)
    return jsonify({'order_id': order_id})


# ---------------------- RUN ----------------------
if __name__ == "__main__":
    app.run(port=5000, debug=True)
