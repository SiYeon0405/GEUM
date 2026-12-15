'use client';
import { useShop } from './Shop';
import { meets, statusNames } from '../lib/meetings';
import Icon from './Icon';
export default function Ceremony() {
  const { filter, tickets } = useShop();
  return (
    <article id="ceremony" className="page inner-page">
      <div className="intro">
        <h1 className="display">Tea Ceremony</h1>
        <p>작은 찻자리에 둘러앉아 금산의 차를 맛보고 이야기를 나눕니다.</p>
      </div>
      <section className="gatherings">
        <div className="section-head">
          <div className="tabs" aria-label="모임 상태" id="status-filter">
            {statusNames.map((label, i) => (
              <button key={label} data-act="events" data-n={i} aria-pressed={filter === i}>
                {label}
              </button>
            ))}
          </div>
          <button className="textlink" data-act="myMeetings">
            내 신청 내역
          </button>
        </div>
        <div className="event-list">
          {meets.map((m, i) => {
            if (filter && filter !== m.status) return null;
            const mine = tickets.find((t) => t.id === i),
              seats = m.cap - m.count;
            return (
              <button type="button" key={i} className="event" data-act="meet" data-n={i}>
                <span className="photo">
                  <img src={'/assets/gather' + i + '.webp'} alt="" />
                </span>
                <span className="event-row">
                  <span className={'status ' + (m.status === 2 ? 'shut' : '')}>
                    {mine ? '신청 완료' : statusNames[m.status]}
                  </span>
                  <span>
                    {mine
                      ? mine.amount + '명 신청'
                      : m.status === 1 && seats
                        ? '잔여 ' + seats + '석'
                        : '신청 마감'}
                  </span>
                </span>
                <strong className="meet-name">{m.name}</strong>
                <span className="meet-line">
                  <Icon name="date" />
                  {m.day} &nbsp; {m.hour}
                </span>
                <span className="meet-line">
                  <Icon name="pin" />
                  {m.area} &nbsp;·&nbsp; 정원 {m.cap}명
                </span>
                <span className="btn outline">
                  {mine ? '신청 내역 보기' : m.status === 1 ? '다회 신청하기' : '다회 살펴보기'}
                  <Icon name="diagonal" />
                </span>
              </button>
            );
          })}
        </div>{' '}
        <p className="notice">해커톤 시연용 일정입니다. 신청 내역은 이 브라우저에만 저장됩니다.</p>
      </section>
    </article>
  );
}
