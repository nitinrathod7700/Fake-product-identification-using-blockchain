// SPDX-License-Identifier: MIT
pragma solidity >=0.8.0;

contract ProductVerification {
    struct Product {
        string productId;
        string company;
        string batch;
        uint256 timestamp;
    }

    mapping(string => Product) public products;
    event ProductAdded(string productId, string company, string batch, uint256 timestamp);

    function addNewProduct(
        string memory _productId,
        string memory _company,
        string memory _batch,
        uint256 _timestamp
    ) public {
        emit ProductAdded(_productId, _company, _batch, _timestamp);
        products[_productId] = Product(_productId, _company, _batch, _timestamp);
    }

    event ProductVerified(string productId, string company, string batch, uint256 timestamp);

    function verifyProduct(string memory _productId)
        public view returns (Product memory)
    {
        Product memory product = products[_productId];

        require(bytes(product.productId).length != 0, "Product not found");
        return product;
    }
}
