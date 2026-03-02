import { db } from './init'
import bibleData from '../assets/bible.json'

export function importBibleData() {
  try {
    db.execSync('BEGIN TRANSACTION')

    const insertStatement = `
      INSERT INTO verses (
        id, book_id, book_name,
        chapter_number, verse_number, content
      )
      VALUES (?, ?, ?, ?, ?, ?)
    `

    bibleData.forEach((verse: any) => {
      db.runSync(insertStatement, [
        verse.id,
        verse.book_id,
        verse.book_name,
        verse.chapter_number,
        verse.verse_number,
        verse.content
      ])
    })

    db.execSync('COMMIT')

    console.log('圣经数据导入完成 ✅')
  } catch (error) {
    db.execSync('ROLLBACK')
    console.error('导入失败', error)
  }
}