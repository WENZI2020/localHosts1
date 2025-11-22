FROM hub.sofadev.res.aliyun-test.sdebank.com/library/nginx:alpine

COPY ./dist /home/admin/dist
ARG envType=default_value
ENV fileName ${envType}
RUN echo "编译打包-当前打包参数:" $fileName;
COPY ./$fileName /etc/nginx/nginx.conf
