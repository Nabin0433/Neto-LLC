const appDir = process.env.NETO_APP_DIR || __dirname;
module.exports = {
  apps: [
    {
      name: "netollc-web",
      cwd: appDir,
      script: `${appDir}/node_modules/next/dist/bin/next`,
      args: "start --hostname 127.0.0.1",
      interpreter: process.execPath,
      exec_mode: "fork",
      instances: 1,
      autorestart: true,
      max_memory_restart: "750M",
      kill_timeout: 15000,
      time: true,
      env: {
        NODE_ENV: "production",
        PORT: process.env.NETO_DEPLOY_PORT || "3000",
      },
    },
  ],
};
