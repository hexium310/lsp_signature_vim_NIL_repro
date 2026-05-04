import { match, P } from 'ts-pattern';

type Mode = 'foo' | 'bar';

match<Mode>('foo')
  .with();
