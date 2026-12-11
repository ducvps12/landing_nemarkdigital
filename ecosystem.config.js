module.exports = {
  apps: [
    {
      name: 'nemarkdigital',
      cwd: 'c:\\Users\\Administrator\\Desktop\\landing_page',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3020',
      env: {
        NODE_ENV: 'production',
        PORT: 3020,
        MYSQL_HOST: '163.61.110.181',
        MYSQL_USER: 'landingnemark',
        MYSQL_PASSWORD: 'landingnemark',
        MYSQL_DATABASE: 'landingnemark',
        SESSION_SECRET: '0vWiDwXUOHbhmfHlmau3h+LHbYgPZxIN7wzZWbOwMqg=',
        TELEGRAM_BOT_TOKEN: '8929035292:AAGWiwOjJTPyghOus6INw5xtqQ-VLdodCDw',
        ADMIN_TELEGRAM_ID: '8285750955',
        ADMIN_NOTIFICATION_EMAIL: 'mtienduc@gmail.com',
      },
    },
  ],
};
