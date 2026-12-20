const routes = [
  {
    id: 'campus-shuttle',
    name: '校園接駁專車',
    kind: '校車專車',
    origins: ['八甲校區'],
    destinations: ['二坪山校區'],
    serviceDays: ['class_day'],
    via: ['八甲校區圓環', '二坪山校區'],
    summary: '往返八甲校區與二坪山校區。訪談資料指出假日及國定假日停駛。',
    warnings: ['不能搭乘此路線前往南苗、苗栗火車站或高鐵站。'],
    timetable: []
  },
  {
    id: 'extended-shuttle',
    name: '延長專車',
    kind: '校車專車',
    origins: ['八甲校區'],
    destinations: ['二坪山校區', '南苗', '苗栗火車站'],
    serviceDays: ['class_day'],
    via: ['八甲校區', '二坪山校區（大門對面）', '地方法院', '南苗', '苗栗火車站'],
    summary: '連接八甲、二坪山與苗栗火車站方向。',
    warnings: ['依訪談，沿線部分站點只能下車、不能上車；請逐站確認官方路線圖。'],
    timetable: []
  },
  {
    id: 'bus-5815-wanwa',
    name: '5815 往彎瓦',
    kind: '公路客運',
    origins: ['八甲校區'],
    destinations: ['二坪山校區'],
    serviceDays: ['class_day', 'holiday', 'makeup_workday', 'return_day'],
    via: ['八甲圓環', '二坪山校門口對面', '彎瓦方向'],
    summary: '從八甲前往二坪山時，訪談提醒搭乘往彎瓦方向。',
    warnings: ['二坪山請至大門對面站牌候車；出發前確認當日客運班次。'],
    timetable: []
  },
  {
    id: 'bus-5815-hsr',
    name: '5815 往高鐵站',
    kind: '公路客運',
    origins: ['八甲校區'],
    destinations: ['南苗', '高鐵苗栗站'],
    serviceDays: ['class_day', 'holiday', 'makeup_workday', 'return_day'],
    via: ['八甲圓環', '南苗', '高鐵苗栗站'],
    summary: '訪談指出此方向由八甲出發不經二坪山，可前往南苗與高鐵站。',
    warnings: ['不要搭此方向前往二坪山；方向及站序請以客運業者公告核對。'],
    timetable: []
  },
  {
    id: 'return-day-extended',
    name: '收休日延長專車（火車站發車）',
    kind: '限定加班車',
    origins: ['苗栗火車站'],
    destinations: ['八甲校區'],
    serviceDays: ['return_day'],
    via: ['苗栗火車站前站', '二坪山校區', '八甲校區'],
    summary: '訪談提及收休日可能加開晚間班次，須以當次公告為準。',
    warnings: ['訪談提到 18:00、19:00、20:10、21:25；此處不視為固定班次，且補班日例外須核對公告。'],
    timetable: []
  }
];

module.exports = routes;
