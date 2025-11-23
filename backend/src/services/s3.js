const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');

function getClient() {
  const endpoint = process.env.S3_ENDPOINT;
  const region = process.env.S3_REGION || 'auto';
  const creds = process.env.S3_ACCESS_KEY && process.env.S3_SECRET_KEY ? { accessKeyId: process.env.S3_ACCESS_KEY, secretAccessKey: process.env.S3_SECRET_KEY } : undefined;
  return new S3Client({ endpoint, region, credentials: creds, forcePathStyle: true });
}

async function getPresignedPutUrl(filename, contentType) {
  const client = getClient();
  const bucket = process.env.S3_BUCKET;
  const command = new PutObjectCommand({ Bucket: bucket, Key: filename, ContentType: contentType });
  const url = await getSignedUrl(client, command, { expiresIn: 60 * 5 });
  return url;
}

module.exports = { getPresignedPutUrl };