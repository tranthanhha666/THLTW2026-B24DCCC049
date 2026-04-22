import React, { useEffect, useState } from 'react';
import { Row, Col, Avatar, Button, Space, Tag, Divider, Spin, Empty } from 'antd';
import {
  FacebookOutlined,
  TwitterOutlined,
  LinkedinOutlined,
  GithubOutlined,
  MailOutlined,
} from '@ant-design/icons';
import { getAuthorInfo } from '@/services/blog';
import type { Author } from '@/models/blog';
import styles from './About.less';

const BlogAbout: React.FC = () => {
  const [author, setAuthor] = useState<Author | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAuthor = async () => {
      setLoading(true);
      try {
        const authorData = await getAuthorInfo();
        setAuthor(authorData);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch author info:', error);
        setLoading(false);
      }
    };

    fetchAuthor();
  }, []);

  if (loading) {
    return <Spin size="large" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }} />;
  }

  if (!author) {
    return <Empty description="Author info not found" />;
  }

  const socialIcons: Record<string, any> = {
    facebook: <FacebookOutlined />,
    twitter: <TwitterOutlined />,
    linkedin: <LinkedinOutlined />,
    github: <GithubOutlined />,
    email: <MailOutlined />,
  };

  return (
    <div className={styles.aboutPage}>
      <Row gutter={[40, 40]}>
        <Col xs={24} sm={24} md={10} lg={8} className={styles.sidebar}>
          <div className={styles.avatarContainer}>
            <Avatar size={200} src={author.avatar} />
          </div>
          <h2 className={styles.name}>{author.name}</h2>
          <p className={styles.bio}>{author.bio}</p>

          <Divider />

          {author.skills && author.skills.length > 0 && (
            <>
              <h3>Skills</h3>
              <div className={styles.skills}>
                {author.skills.map((skill) => (
                  <Tag key={skill} color="blue">
                    {skill}
                  </Tag>
                ))}
              </div>
              <Divider />
            </>
          )}

          {author.socialLinks && Object.keys(author.socialLinks).length > 0 && (
            <>
              <h3>Connect</h3>
              <Space direction="vertical" className={styles.socialLinks}>
                {author.socialLinks.facebook && (
                  <Button
                    type="text"
                    icon={socialIcons.facebook}
                    href={author.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Facebook
                  </Button>
                )}
                {author.socialLinks.twitter && (
                  <Button
                    type="text"
                    icon={socialIcons.twitter}
                    href={author.socialLinks.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Twitter
                  </Button>
                )}
                {author.socialLinks.linkedin && (
                  <Button
                    type="text"
                    icon={socialIcons.linkedin}
                    href={author.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </Button>
                )}
                {author.socialLinks.github && (
                  <Button
                    type="text"
                    icon={socialIcons.github}
                    href={author.socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </Button>
                )}
                {author.socialLinks.email && (
                  <Button
                    type="text"
                    icon={socialIcons.email}
                    href={`mailto:${author.socialLinks.email}`}
                  >
                    Email
                  </Button>
                )}
              </Space>
            </>
          )}
        </Col>

        <Col xs={24} sm={24} md={14} lg={16} className={styles.content}>
          <h1>About Me</h1>
          <p>
            Welcome! I'm a passionate developer and blogger who loves sharing knowledge and experiences
            in the tech community.
          </p>
          <p>
            On this blog, you'll find articles, tutorials, and insights about web development,
            programming best practices, and modern technologies.
          </p>
          <h2>My Journey</h2>
          <p>
            I started my journey in tech several years ago with a curiosity about how things work.
            Since then, I've worked on various projects and continuously learned new technologies
            and methodologies.
          </p>
          <h2>This Blog</h2>
          <p>
            This blog was created to document my learning journey and share knowledge with others
            in the community. I hope you find the content useful and inspiring.
          </p>
        </Col>
      </Row>
    </div>
  );
};

export default BlogAbout;
