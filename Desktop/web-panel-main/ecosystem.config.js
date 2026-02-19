module.exports = {
  apps: [
    {
      name: "nextjs-app",
      script: "./node_modules/next/dist/bin/next",
      args: "start -p 3000",
      cwd: "/home/ubuntu/web-panel",
      env: {
        NODE_ENV: "production"
      }
    }
  ]
};
