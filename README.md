# mi lambda

AWS Lambda function

## Quick Start

### Prerequisites
- Node.js 18.x or later
- AWS CLI (for deployment)
- Git

### Installation

```bash
npm install
```

### Local Testing

```bash
npm start
```

### Deployment to AWS Lambda

1. Build your function:
   ```bash
   npm run build
   ```

2. Deploy using AWS SAM, CloudFormation, or the AWS Console

3. Or use the AWS CLI:
   ```bash
   aws lambda create-function \
     --function-name mi lambda \
     --runtime nodejs18.x \
     --role arn:aws:iam::YOUR_ACCOUNT_ID:role/lambda-role \
     --handler handler.handler \
     --zip-file fileb://function.zip
   ```

## Project Structure

```
.
├── handler.js              # Lambda handler entry point
├── tests/                  # Unit tests
├── package.json            # Project dependencies
├── README.md              # This file
└── .gitignore             # Git ignore rules
```

## Environment Variables

Create a `.env` file in the root directory:

```
# Example environment variables
AWS_REGION=us-east-1
ENVIRONMENT=development
```

## Handler Signature

Your Lambda handler should follow this signature:

```javascript
export const handler = async (event, context) => {
  // Your code here
  return {
    statusCode: 200,
    body: JSON.stringify({ message: 'Success' })
  };
};
```

### Parameters
- **event**: The input to your Lambda function (from API Gateway, S3, etc.)
- **context**: Metadata about the Lambda invocation

### Return Value
Return an object with the appropriate structure for your use case.

## Testing

Run tests:
```bash
npm test
```

## Author

Developer

## License

MIT
