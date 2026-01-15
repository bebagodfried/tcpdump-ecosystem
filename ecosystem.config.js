const dotenv   = require('dotenv');
const path     = require('path');

const envFile  = path.resolve(__dirname, '.env');
dotenv.config({
   path: envFile
});

module.exports = {
   apps: [
      {
         name: `tcpdumps-${ process.env.PCAP_NAME }-on-${ process.env.PCAP_PORT }`,
         script: '/usr/bin/env',
         args: [
            'bash', '-c',
            `tcpdump -i any "port ${ process.env.PCAP_PORT }" -G 86400 -w ${ process.env.PCAP_PATH || process.env.PCAP_USER }/tcpdumps/tcpdumps-${ process.env.PCAP_NAME }-on-${ process.env.PCAP_PORT }.%d-%m-%Y.dump.pcap`
         ],
         cwd: process.env.PCAP_PATH || `/home/${ process.env.PCAP_USER }/tcpdumps`,
         user: process.env.PCAP_USER,
         autorestart: false,
         time: true,
         merge_logs: true,
         log_date_format: 'YYYY-MM-DD HH:mm:ss',
         error_file: `${ process.env.PCAP_PATH || process.env.PCAP_USER }/tcpdumps-${ process.env.PCAP_NAME }-on-${ process.env.PCAP_PORT }-error.log`,
         out_file: `${ process.env.PCAP_PATH || process.env.PCAP_USER }/tcpdumps-${ process.env.PCAP_NAME }-on-${ process.env.PCAP_PORT }-out.log`,
         env: {
            NODE_ENV: 'production',
            ...process.env
         }
      }
   ]
}
