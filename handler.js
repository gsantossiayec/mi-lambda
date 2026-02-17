/**
 * AWS Lambda Handler
 * 
 * This is the entry point for your Lambda function.
 * The handler receives events from AWS Lambda and returns a response.
 */

export const handler = async (event, context) => {
  console.log('Event:', JSON.stringify(event, null, 2));
  console.log('Context:', {
    functionName: context.functionName,
    memoryLimitInMB: context.memoryLimitInMB,
    requestId: context.requestId,
  });

  try {
    // Your Lambda logic here
    const response = {
      statusCode: 200,
      body: JSON.stringify({
        message: 'Hello from Lambda!',
        timestamp: new Date().toISOString(),
      }),
    };

    return response;
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: 'Internal server error',
        error: error.message,
      }),
    };
  }
};

// Local testing
if (import.meta.url === `file://${process.argv[1]}`) {
  const mockEvent = {
    path: '/test',
    httpMethod: 'GET',
  };

  const mockContext = {
    functionName: 'local-test',
    memoryLimitInMB: 128,
    requestId: 'local-123',
  };

  handler(mockEvent, mockContext).then((result) => {
    console.log('\nResponse:', JSON.stringify(result, null, 2));
  });
}
