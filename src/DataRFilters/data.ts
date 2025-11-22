import OSS from 'ali-oss';
import { v4 as uuidv4 } from 'uuid';
import { FcMessage, FcNotification } from '@ngfed/fc-components';

export const uploadFile = async (
  file: File,
  fileType: string = '',
  fileSize: number = 0,
) => {
  if (fileType) {
    let isJpgOrPng;
    let fileTypeList = fileType.split('|');
    for (let i = 0; i < fileTypeList.length; i++) {
      if (fileTypeList[i] == file.type) {
        isJpgOrPng = true;
        break;
      } else {
        isJpgOrPng = false;
      }
    }
    let showFileType = fileTypeList.map(item => {
      return item.split('/')[1].toUpperCase();
    });
    if (!isJpgOrPng) {
      FcMessage.warning('要求文件格式：' + showFileType.join('/'));
      return '';
    }
  }
  if (fileSize) {
    if (fileSize < file.size / 1024) {
      FcMessage.warning(
        '限制文件大小：' +
          (fileSize / 1024 >= 1
            ? String(fileSize / 1024) + 'M'
            : String(fileSize) + 'K'),
      );
      return '';
    }
  }
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Credentials': true,
    'Access-Control-Allow-Methods': '*',
    'Access-Control-Allow-Headers': 'x-oss-object-acl',
  };
  const type =
    file.type == 'image/png'
      ? 'png'
      : file.type == 'image/jpeg' || file.type == 'image/jpg'
      ? 'jpg'
      : file.type;
  const getUid = new Date().getTime() + uuidv4().split('-')[0];
  const client = new OSS({
    accessKeyId: 'LTAI5tAqNkXu9vdec81Pu1Ja',
    accessKeySecret: 'x1oFLvOxQDYQSbvSxxDGnRkXOxwiBi',
    authorizationV4: true,
    region: 'oss-cn-guangzhou',
    endpoint: 'https://oss-cn-guangzhou.aliyuncs.com',
    bucket: 'prd-ngdb-app',
  });
  let dataSon = null;
  await client
    .multipartUpload(`cmepcenter/${getUid}.${type}`, file, { headers })
    .then((res: any) => {
      dataSon = res.name;
    })
    .catch((err: any) => {
      FcNotification.error({
        message: '错误信息',
        description: JSON.stringify(err),
      });
    });
  return dataSon
    ? 'https://prd-ngdb-app.oss-cn-guangzhou.aliyuncs.com/' + dataSon
    : '';
};
