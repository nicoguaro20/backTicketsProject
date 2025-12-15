const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const {
  DynamoDBDocumentClient,
  ScanCommand,
} = require("@aws-sdk/lib-dynamodb");

const TABLE_NAME = process.env.TABLE_NAME;
const isOffline = process.env.IS_OFFLINE === "true";

let dynamoDbClientParams = {};

if (isOffline) {
  dynamoDbClientParams = {
    region: "localhost",
    endpoint: "http://localhost:8001",
    credentials: {
      accessKeyId: "dummy",
      secretAccessKey: "dummy",
    },
  };
}

const client = new DynamoDBClient(dynamoDbClientParams);
const dynamodb = DynamoDBDocumentClient.from(client);

const getAllUsers = async () => {
  try {
    const params = {
      TableName: TABLE_NAME,

      // ✅ SOLO usuarios reales
      FilterExpression: "entityType = :entity",

      ExpressionAttributeValues: {
        ":entity": "USER",
      },
    };

    const result = await dynamodb.send(new ScanCommand(params));

    // 🧹 Limpieza opcional (no devolver password)
    const users = (result.Items || []).map(({ password, ...rest }) => rest);

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({
        users,
      }),
    };
  } catch (error) {
    console.error("Error getting all users:", error);

    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({
        error: "Internal Server Error",
        message: error.message,
      }),
    };
  }
};

module.exports = { getAllUsers };
