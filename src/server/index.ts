import express from 'express';

import { redis, createServer, context, getServerPort } from '@devvit/web/server';
import { createPost } from './core/post';

const app = express();

// Middleware for JSON body parsing
app.use(express.json());
// Middleware for URL-encoded body parsing
app.use(express.urlencoded({ extended: true }));
// Middleware for plain text body parsing
app.use(express.text());

const router = express.Router();


router.get('/api/melody/download', async (_req, res)=>{
  const {postId} = context;
  if (!postId) {
    console.error('API Init Error: postId not found in devvit context');
    res.status(400).json({
      status: 'error',
      message: 'postId is required but missing from context',
    });
    return;
  }
  console.log("downloading melody")
  const result = await redis.get(postId)
  console.log(`get result: ${result}`)
  if(result == undefined){
    res.json({
      type: 'empty'
    })
  }else{
    const parsed = JSON.parse(JSON.parse(result))
    res.json({
      frequency: parsed.frequency,
      name: parsed.name,
      freeStyle: parsed.freeStyle,
      type:'complete'
    })
  }
})

router.post('/api/melody/upload', async (req, res):Promise<void>=>{
    const { postId } = context;
    const body = req.body
    if (!postId) {
      console.error('API Init Error: postId not found in devvit context');
      res.status(400).json({
        status: 'error',
        message: 'postId is required but missing from context',
      });
      return;
    }
    console.log(`upload body: ${JSON.stringify(body)}`)
    await redis.set(postId, JSON.stringify(body))
    res.json({
      type:'upload',
      navigateTo: `https://reddit.com/r/${context.subredditName}/comments/${postId}`,
    })
})

/*router.post('/internal/on-app-install', async (_req, res): Promise<void> => {
  try {
    const post = await createPost();

    res.json({
      status: 'success',
      message: `Post created in subreddit ${context.subredditName} with id ${post.id}`,
    });
  } catch (error) {
    console.error(`Error creating post: ${error}`);
    res.status(400).json({
      status: 'error',
      message: 'Failed to create post',
    });
  }
});*/

router.post('/internal/menu/post-create', async (_req, res): Promise<void> => {
  try {
    console.log("post-create trigger")
    const post = await createPost();
    res.json({
      navigateTo: `https://reddit.com/r/${context.subredditName}/comments/${post.id}`,
    });
  } catch (error) {
    console.error(`Error creating post: ${error}`);
    res.status(400).json({
      status: 'error',
      message: 'Failed to create post',
    });
  }
});

// Use router middleware
app.use(router);

// Get port from environment variable with fallback
const port = getServerPort();

const server = createServer(app);
server.on('error', (err) => console.error(`server error; ${err.stack}`));
server.listen(port);
