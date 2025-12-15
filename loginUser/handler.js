const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, GetCommand } = require("@aws-sdk/lib-dynamodb");

const TABLE_NAME = process.env.TABLE_NAME;

const client = new DynamoDBClient({});
const dynamodb = DynamoDBDocumentClient.from(client);

// ✅ CORS headers
const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Methods": "OPTIONS,POST,GET,PATCH",
};

exports.loginUser = async (event) => {

  // 🔥 Preflight OPTIONS (obligatorio)
  if (event.requestContext?.http?.method === "OPTIONS") {
    return {
      statusCode: 200,
      headers,
      body: "",
    };
  }

  try {
    if (!event.body) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Body is required" }),
      };
    }

    const { email, password } = JSON.parse(event.body);

    if (!email || !password) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "email and password are required" }),
      };
    }

    const normalizedEmail = email.trim().toLowerCase();

    // 1️⃣ Lookup por email
    const lookup = await dynamodb.send(
      new GetCommand({
        TableName: TABLE_NAME,
        Key: {
          pk: `EMAIL#${normalizedEmail}`,
          sk: "LOOKUP",
        },
      })
    );

    if (!lookup.Item) {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: "User not found" }),
      };
    }

    const userId = lookup.Item.userId;

    // 2️⃣ Obtener usuario real
    const user = await dynamodb.send(
      new GetCommand({
        TableName: TABLE_NAME,
        Key: {
          pk: `USER#${userId}`,
          sk: "METADATA",
        },
      })
    );

    if (!user.Item) {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: "User not found" }),
      };
    }

    // 3️⃣ Validar password
    if (user.Item.password !== password) {
      return {
        statusCode: 401,
        headers,
        body: JSON.stringify({ error: "Invalid credentials" }),
      };
    }

    // ✅ LOGIN OK
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        message: "Login successful",
        userId: user.Item.userId,
        email: user.Item.email,
        isAdmin: user.Item.isAdmin === true, // 🔑 CLAVE
      }),
    };

  } catch (err) {
    console.error("Error in loginUser:", err);

    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: "Internal Server Error" }),
    };
  }
};
