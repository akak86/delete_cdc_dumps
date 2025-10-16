# CDC Dump S3 Service

This service provides an endpoint to receive POST requests and save the request body to an S3 bucket. The filename is a timestamp, and the file is saved in the `/CDC_Dump` directory.

## Prerequisites

- Node.js and npm
- Access to an SAP BTP Cloud Foundry environment
- An S3 bucket and service instance created in your Cloud Foundry space

## Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd <repository-directory>
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## Configuration

1. **`manifest.yml`:**
   - Replace `s3-bucket-service` with the name of your S3 service instance.
   - Replace `your-s3-bucket-name` with the name of your S3 bucket.

2. **Environment Variables:**
   The service uses the `S3_BUCKET_NAME` environment variable. This is set in the `manifest.yml` file.

## Deployment

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Cloud Foundry:**
   ```bash
   cf push
   ```

## Usage

Send a POST request to the application's URL with the data you want to save in the request body. The `Content-Type` header should be `application/octet-stream`.

### Example using cURL

```bash
curl -X POST -H "Content-Type: application/octet-stream" --data-binary "@/path/to/your/file.txt" <application-url>
```