set HTTP_PROXY=http://proxy.infosec.fedex.com:443 

set HTTPS_PROXY=http://proxy.infosec.fedex.com:443 

set NO_PROXY=172.16.*,172.17.*,172.18.*,172.19.*,172.20.*,172.21.*,172.22.*,172.23.*,172.24.*,172.25.*,172.26.*,172.27.*,172.28.*,172.29.*,172.30.*,172.31.*,192.168.*,10.*,199.82.*,199.81.*,155.161.*,146.18.*,161.135.*,165.150.*,204.135.*,192.189.184.*,192.189.185.*,192.189.186.*,192.189.187.*,170.86.*,170.5.*,170.170.*,*.fedex.com 
:: Check if the file .nprmc exists in the default user directory and rename it to .nprmc.ignore 
if exist "%USERPROFILE%\.npmrc" ( 
    rename "%USERPROFILE%\.npmrc" .npmrc.ignore 
) 
 npm run rtship_sps_open