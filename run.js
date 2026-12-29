const path = require('path');
const newman = require('newman');

if (!process.env.GOREST_TOKEN) {
  console.error('Set the GOREST_TOKEN environment variable');
  process.exit(1);
}

newman.run(
  {
    collection: path.join(__dirname, 'postman', 'gorest.postman_collection.json'),
    environment: path.join(__dirname, 'postman', 'gorest.postman_environment.json'),
    envVar: [{ key: 'token', value: process.env.GOREST_TOKEN }],
    reporters: 'cli'
  },
  (error, summary) => {
    if (error) {
      console.error(error.message);
    }
    process.exitCode = error || summary.run.failures.length ? 1 : 0;
  }
);
