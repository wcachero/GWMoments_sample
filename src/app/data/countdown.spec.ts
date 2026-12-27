import { computeWeddingCountdown, isRsvpDeadlinePassed } from './countdown';

const DATE_ISO = '2027-10-18T14:00:00+08:00';

describe('computeWeddingCountdown', () => {
  it('shows upcoming countdown with days more than one day before the wedding', () => {
    const res = computeWeddingCountdown(Date.parse('2027-10-14T14:00:00+08:00'), DATE_ISO);
    expect(res.phase).toBe('upcoming');
    expect(res.statusBadge).toBe('Counting Down');
    expect(res.showTimer).toBe(true);
    expect(res.showDays).toBe(true);
    expect(res.days).toBe(4);
    expect(res.hours).toBe(0);
    expect(res.passed).toBe(false);
  });

  it('shows Tomorrow Is the Day on October 17', () => {
    const res = computeWeddingCountdown(Date.parse('2027-10-17T18:00:00+08:00'), DATE_ISO);
    expect(res.phase).toBe('tomorrow');
    expect(res.statusBadge).toBe('Tomorrow Is the Day');
    expect(res.showTimer).toBe(true);
    expect(res.hours).toBe(20);
    expect(res.passed).toBe(false);
  });

  it('shows This Is the Day with hours/minutes/seconds to 2:00 PM on wedding morning', () => {
    const res = computeWeddingCountdown(Date.parse('2027-10-18T04:33:39+08:00'), DATE_ISO);
    expect(res.phase).toBe('wedding_day');
    expect(res.statusBadge).toBe('This Is the Day');
    expect(res.showTimer).toBe(true);
    expect(res.showDays).toBe(false);
    expect(res.isLive).toBe(true);
    expect(res.days).toBe(0);
    expect(res.hours).toBe(9);
    expect(res.minutes).toBe(26);
    expect(res.seconds).toBe(21);
    expect(res.passed).toBe(false);
  });

  it('shows Now Seating status between 1:30 PM and 1:59:59 PM on wedding day', () => {
    const res = computeWeddingCountdown(Date.parse('2027-10-18T13:45:00+08:00'), DATE_ISO);
    expect(res.phase).toBe('seating');
    expect(res.statusBadge).toBe('This Is the Day · Now Seating');
    expect(res.showTimer).toBe(true);
    expect(res.showDays).toBe(false);
    expect(res.minutes).toBe(15);
    expect(res.passed).toBe(false);
  });

  it('transitions to Ceremony in Progress right at 2:00 PM', () => {
    const res = computeWeddingCountdown(Date.parse('2027-10-18T14:00:00+08:00'), DATE_ISO);
    expect(res.phase).toBe('ceremony');
    expect(res.statusBadge).toBe('This Is the Day · Ceremony in Progress');
    expect(res.showTimer).toBe(false);
    expect(res.isLive).toBe(true);
    expect(res.afterTitle).toBe('The Ceremony Has Begun');
    expect(res.afterCtaSection).toBe('day');
    expect(res.passed).toBe(true);
  });

  it('transitions to Reception at 3:30 PM', () => {
    const res = computeWeddingCountdown(Date.parse('2027-10-18T16:15:00+08:00'), DATE_ISO);
    expect(res.phase).toBe('reception');
    expect(res.statusBadge).toBe('This Is the Day · Reception');
    expect(res.heading).toBe('Just Married');
    expect(res.afterCtaSection).toBe('venue');
    expect(res.passed).toBe(true);
  });

  it('transitions to Happily Married after the celebration concludes at 9:00 PM', () => {
    const res = computeWeddingCountdown(Date.parse('2027-10-18T21:30:00+08:00'), DATE_ISO);
    expect(res.phase).toBe('married');
    expect(res.statusBadge).toBe('Forever Begins');
    expect(res.heading).toBe('Happily Married');
    expect(res.afterCtaSection).toBe('moments');
    expect(res.passed).toBe(true);
  });
});

describe('isRsvpDeadlinePassed', () => {
  const DEADLINE_ISO = '2027-10-01T23:59:59+08:00';

  it('returns false on or before the RSVP deadline', () => {
    expect(isRsvpDeadlinePassed(Date.parse('2027-10-01T23:59:59+08:00'), DEADLINE_ISO)).toBe(false);
    expect(isRsvpDeadlinePassed(Date.parse('2027-09-15T12:00:00+08:00'), DEADLINE_ISO)).toBe(false);
  });

  it('returns true after the RSVP deadline has passed', () => {
    expect(isRsvpDeadlinePassed(Date.parse('2027-10-02T00:00:00+08:00'), DEADLINE_ISO)).toBe(true);
    expect(isRsvpDeadlinePassed(Date.parse('2027-10-18T01:00:00+08:00'), DEADLINE_ISO)).toBe(true);
  });
});
