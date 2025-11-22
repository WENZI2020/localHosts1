import { request } from '@/pages/utils';

export function getCustomerSelectOptions(option) {
  return request(`${process.env.BASEURL}/work/chooseCustomer`, {
    method: 'get',
    ...option,
  });
}

export function getProjectSelectOptions(option) {
  return request(`${process.env.BASEURL}/work/chooseProject`, {
    method: 'post',
    ...option,
  });
}
export function deleteRole(option) {
  return request(`${process.env.BASEURL}/permission/role/delete`, {
    method: 'delete',
    ...option,
  });
}
