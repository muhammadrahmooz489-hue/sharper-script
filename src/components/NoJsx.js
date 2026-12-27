import React from 'react';

// Task 6: React without JSX - React.createElement(type, props, children)
const NoJsx = () =>
  React.createElement(
    'section',
    null,
    React.createElement('h3', null, 'Task 6: React without JSX'),
    React.createElement('p', null, 'This paragraph was created with React.createElement.')
  );

export default NoJsx;
